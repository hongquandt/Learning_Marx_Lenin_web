import { useState, useEffect } from 'react'
import {
  BookOpen,
  Check,
  RotateCcw,
  Shuffle,
  ArrowLeft,
  ArrowRight,
  Layers,
  Undo2,
  Repeat2,
} from 'lucide-react'
import { essays, questions, shuffle } from './course'

const cards = [...questions, ...essays.flatMap((e) => e.lesson.pairs)]
const lookup = Object.fromEntries(cards.map((q) => [q.id, q]))
const days = [1, 3, 7, 14, 30]
export const dueCount = (data) => cards.filter((c) => data.schedule[c.id]?.due <= Date.now()).length

function selectDeck(mode, topic, data) {
  return cards
    .filter((card) => {
      if (topic && card.topic !== Number(topic)) return false
      switch (mode) {
        case 'due':
          return data.schedule[card.id]?.due <= Date.now()
        case 'new':
          return !data.schedule[card.id]
        case 'again':
          return data.schedule[card.id]?.level === -1
        case 'word':
          return !!card.n
        case 'core':
          return card.n && card.topic
        case 'extra':
          return !card.topic
        case 'understand':
          return !card.n
        case 'saved':
          return data.saved.includes(card.id)
        default:
          return true
      }
    })
    .map((q) => q.id)
}

function round(ids, mode, topic) {
  return { ids, mode, topic, index: 0, missed: [] }
}

export default function Cards({ data, update, target }) {
  const [flipped, setFlipped] = useState(false)
  const [undo, setUndo] = useState(null)
  const [session, setSession] = useState(() => {
    const topic = essays.some((e) => e.n === Number(target)) ? target : ''
    const mode = ['due', 'saved'].includes(target) ? target : 'all'
    if (
      data.round &&
      (!target || (topic && topic === data.round.topic)) &&
      data.round.index < data.round.ids.length
    )
      return data.round
    return round(selectDeck(mode, topic, data), mode, topic)
  })
  const { ids, mode, topic, index, missed } = session
  const id = ids[index],
    card = lookup[id]
  const lesson = card?.topic ? essays[card.topic - 1] : null
  const level = Math.min(days.length - 1, (data.schedule[id]?.level ?? -1) + 1)
  const due = dueCount(data)
  function move(next, patch = {}) {
    setSession(next)
    setFlipped(false)
    update({ round: next, ...patch })
  }
  function start(mode, topic, ids = selectDeck(mode, topic, data)) {
    setUndo(null)
    move(round(ids, mode, topic))
  }
  function rate(known) {
    setUndo({ session, schedule: data.schedule, done: data.done })
    const schedule = {
      ...data.schedule,
      [id]: { level: known ? level : -1, due: Date.now() + (known ? days[level] * 86400000 : 0) },
    }
    const done = new Set(data.done)
    if (card.n) {
      if (known) done.add(id)
      else done.delete(id)
    }
    move(
      { ...session, index: index + 1, missed: known ? missed : [...missed, id] },
      { schedule, done: [...done] },
    )
  }
  function restore() {
    move(undo.session, { schedule: undo.schedule, done: undo.done })
    setUndo(null)
    setFlipped(true)
  }
  useEffect(() => {
    const handle = (e) => {
      if (
        !card ||
        e.repeat ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        ['SELECT', 'INPUT', 'TEXTAREA'].includes(e.target.tagName)
      )
        return
      if (e.code === 'Space' && (!e.target.closest('button') || e.target.closest('.flip'))) {
        e.preventDefault()
        setFlipped((f) => !f)
      }
      if (flipped && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
        rate(e.key === 'ArrowRight')
      }
    }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  })
  return (
    <section className="narrow memory">
      <div className="row">
        <h2>Thẻ nhớ</h2>
        <button className="textlink" onClick={() => start('due', '')}>
          <Repeat2 />
          {due} thẻ đến hạn
        </button>
      </div>
      <p className="muted">
        60 câu từ đề cương và 30 thẻ kiểm tra mức hiểu. Hãy tự trả lời trước khi lật thẻ.
      </p>
      <div className="deckFilters">
        <select
          value={mode}
          aria-label="Bộ thẻ"
          onChange={(e) =>
            start(e.target.value, ['extra', 'due', 'saved'].includes(e.target.value) ? '' : topic)
          }
        >
          <option value="all">Tất cả thẻ</option>
          <option value="word">Câu ngắn trong Word</option>
          <option value="core">Câu ngắn trọng tâm</option>
          <option value="extra">Câu ngắn mở rộng</option>
          <option value="understand">Kiểm tra mức hiểu</option>
          <option value="new">Chưa học</option>
          <option value="due">Đến hạn ôn</option>
          <option value="again">Cần ôn lại</option>
          <option value="saved">Câu ngắn đã lưu</option>
          {mode === 'repeat' && <option value="repeat">Thẻ sai lượt trước</option>}
        </select>
        <select
          aria-label="Chủ đề"
          value={topic}
          onChange={(e) => start(['repeat', 'extra'].includes(mode) ? 'all' : mode, e.target.value)}
        >
          <option value="">Tất cả chủ đề</option>
          {essays.map((t) => (
            <option key={t.n} value={t.n}>
              {t.chapter}.{t.number} · {t.title}
            </option>
          ))}
        </select>
        <button
          className="btn"
          disabled={ids.length - index < 2}
          onClick={() => {
            setUndo(null)
            move({ ...session, ids: [...ids.slice(0, index), ...shuffle(ids.slice(index))] })
          }}
        >
          <Shuffle />
          Trộn thẻ
        </button>
      </div>
      {card ? (
        <>
          <div className="row cardStatus">
            <span>
              Thẻ {index + 1} / {ids.length}
            </span>
            <span>
              {index - missed.length} đã nhớ · {missed.length} cần ôn
            </span>
          </div>
          <progress max={ids.length} value={index} />
          <button
            className={'panel flip ' + (flipped ? 'shown' : '')}
            onClick={() => setFlipped(!flipped)}
            aria-live="polite"
          >
            <span className="tag">
              <Layers /> Chương {card.chapter} ·{' '}
              {card.n ? 'Câu ' + card.n + (card.topic ? '' : ' mở rộng') : 'Kiểm tra mức hiểu'}
            </span>
            <span className="flashTitle">{card.title}</span>
            {flipped ? (
              <span className="flashAnswer">{card.answer}</span>
            ) : (
              <span className="turn">
                <Repeat2 />
                Bấm để lật thẻ
              </span>
            )}
          </button>
          {flipped && card.sourceNote && <p className="cardSourceNote muted">{card.sourceNote}</p>}
          <div className="ratings">
            <button className="btn" disabled={!flipped} onClick={() => rate(false)}>
              <ArrowLeft />
              Cần ôn lại
            </button>
            <button className="btn primary" disabled={!flipped} onClick={() => rate(true)}>
              Đã nhớ
              <ArrowRight />
            </button>
          </div>
          <p className="hint muted">
            {flipped
              ? 'Nếu đã nhớ, thẻ sẽ đến hạn sau ' + days[level] + ' ngày.'
              : 'Lật thẻ để tự đánh giá. Có thể dùng phím cách và hai phím mũi tên.'}
          </p>
          {lesson && (
            <a href={'#' + lesson.id} className="textlink">
              <BookOpen />
              {lesson.title}
            </a>
          )}
        </>
      ) : (
        <section className="panel finish">
          {ids.length ? (
            <>
              <Check />
              <h2>
                Đã nhớ {ids.length - missed.length}/{ids.length} thẻ
              </h2>
              <p>
                {missed.length
                  ? 'Bạn còn ' + missed.length + ' thẻ cần ôn lại.'
                  : 'Bạn đã hoàn thành lượt này. Các thẻ sẽ xuất hiện lại khi đến hạn.'}
              </p>
              {missed.length > 0 && (
                <button className="btn primary" onClick={() => start('repeat', topic, missed)}>
                  Ôn lại {missed.length} thẻ
                </button>
              )}
              <button className="btn" onClick={() => start(mode, topic, shuffle(ids))}>
                <RotateCcw />
                Làm lại
              </button>
            </>
          ) : (
            <>
              <h3>Không có thẻ trong bộ lọc này</h3>
              <p className="muted">Bạn có thể chọn bộ thẻ khác hoặc ôn tất cả chủ đề.</p>
              <button className="btn" onClick={() => start('all', '')}>
                Xem tất cả thẻ
              </button>
            </>
          )}
        </section>
      )}
      {undo && (
        <button className="textlink revert" onClick={restore}>
          <Undo2 />
          Hoàn tác đánh giá
        </button>
      )}
    </section>
  )
}
