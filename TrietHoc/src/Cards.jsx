import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Check, Layers, Repeat2, Shuffle, Undo2 } from 'lucide-react'
import { essays, questions, shuffle } from './course'
import {
  advanceRound,
  cardRating,
  cardStatus,
  cardsById,
  conceptCount,
  daysUntil,
  flashcards,
  selectCards,
  startRound,
} from './flashcards'

const modes = [
  ['guided', 'Lượt đề xuất'],
  ['due', 'Đến hạn ôn'],
  ['new', 'Chưa học'],
  ['concepts', 'Kiến thức trọng tâm'],
  ['word', '60 câu ngắn trong Word'],
  ['extra', 'Câu 51–60 trong Word'],
  ['saved', 'Câu ngắn đã lưu'],
  ['all', 'Tất cả thẻ'],
]
const ratings = [
  ['again', 'Quên'],
  ['partial', 'Nhớ một phần'],
  ['good', 'Nhớ đủ'],
]

function initialRound(data, target) {
  const topic = essays.find((essay) => essay.n === Number(target))
  const mode = topic ? 'concepts' : ['due', 'saved', 'word'].includes(target) ? target : 'guided'
  const topicId = topic ? String(topic.n) : ''
  const oldRound = data.studyRound
  if (
    oldRound?.pending.length &&
    (!target || (oldRound.topic === topicId && oldRound.mode === mode))
  ) {
    return oldRound
  }
  return startRound(mode, topicId, selectCards({ ...data, mode, topic: topicId }, Date.now()))
}

function CardSource({ card, lesson }) {
  return (
    <div className="flashSource">
      <BookOpen aria-hidden="true" />
      <div>
        <strong>Nguồn đối chiếu</strong>
        <div>
          {card.n ? (
            <a href={'#q' + card.n}>Đề cương Word · Câu ngắn {card.n}</a>
          ) : (
            <a href={'#' + lesson.id}>
              Đề cương Word · Chương {lesson.chapter}, mục {lesson.number} · {card.section}
            </a>
          )}
          {card.slide && (
            <a href={'./slide.pdf#page=' + card.slide} target="_blank" rel="noreferrer">
              Slide {card.slide}
            </a>
          )}
          {card.answerSource && (
            <a href={'#e' + card.answerSource}>Định nghĩa đầy đủ trong bài tự luận</a>
          )}
        </div>
        {card.sourceNote && <small>{card.sourceNote}</small>}
      </div>
    </div>
  )
}

export default function Cards({ data, update, target }) {
  const [round, setRound] = useState(() => initialRound(data, target))
  const [revealed, setRevealed] = useState(false)
  const [undo, setUndo] = useState(null)
  const [now, setNow] = useState(Date.now)
  const flipButton = useRef(null)
  const { mode, topic, ids, pending, retried, results } = round
  const id = pending[0]
  const card = cardsById[id]
  const lesson = card?.topic ? essays[card.topic - 1] : null
  const entry = data.schedule[id]
  const status = cardStatus(entry, now)
  const due = selectCards({ ...data, mode: 'due', topic: '' }, now).length
  const fresh = selectCards({ ...data, mode: 'new', topic: '' }, now).length
  const remembered = Object.values(results).filter((result) => result === 'good').length
  const partial = Object.values(results).filter((result) => result === 'partial').length
  const forgotten = Object.values(results).filter((result) => result === 'again').length
  const remaining = new Set(pending).size
  const completed = ids.length - remaining

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(timer)
  }, [])

  function move(next, patch) {
    setRound(next)
    setRevealed(false)
    update({ studyRound: next, ...patch })
  }

  function start(nextMode, nextTopic) {
    const timestamp = Date.now()
    const cards = selectCards({ ...data, mode: nextMode, topic: nextTopic }, timestamp)
    setUndo(null)
    setNow(timestamp)
    move(startRound(nextMode, nextTopic, cards))
  }

  function rate(rating) {
    if (!revealed || !card) return
    const timestamp = Date.now()
    setUndo({ round, schedule: data.schedule })
    setNow(timestamp)
    move(advanceRound(round, rating), {
      schedule: { ...data.schedule, [id]: cardRating(entry, rating, timestamp) },
    })
    requestAnimationFrame(() => {
      flipButton.current?.focus({ preventScroll: true })
      if (flipButton.current?.getBoundingClientRect().top < 0) {
        flipButton.current.scrollIntoView({ block: 'start' })
      }
    })
  }

  function restore() {
    move(undo.round, { schedule: undo.schedule })
    setUndo(null)
    setRevealed(true)
  }

  useEffect(() => {
    function handleKey(event) {
      if (
        !card ||
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.target.closest('input,textarea,select,[contenteditable]')
      )
        return
      if (event.code === 'Space' && !event.target.closest('button,a,summary')) {
        event.preventDefault()
        setRevealed((value) => !value)
      }
      if (revealed && ['1', '2', '3'].includes(event.key)) {
        event.preventDefault()
        rate(ratings[Number(event.key) - 1][0])
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  })

  function ratingHint(rating) {
    if (rating === 'again') {
      return !retried.includes(id) && pending.length > 1 ? 'Gặp lại trong lượt' : 'Đến hạn ngay'
    }
    const next = cardRating(entry, rating, now)
    if (next === entry) return 'Giữ lịch đã hẹn'
    return 'Ôn sau ' + daysUntil(next, now) + ' ngày'
  }

  return (
    <section className="narrow memory">
      <div className="flashHeader">
        <h2>Thẻ nhớ</h2>
        <div className="flashOverview">
          <button onClick={() => start('due', '')} aria-pressed={mode === 'due' && !topic}>
            <strong>{due}</strong>
            <span>Đến hạn</span>
          </button>
          <button onClick={() => start('new', '')} aria-pressed={mode === 'new' && !topic}>
            <strong>{fresh}</strong>
            <span>Chưa học</span>
          </button>
          <button onClick={() => start('all', '')} aria-pressed={mode === 'all' && !topic}>
            <strong>{flashcards.length}</strong>
            <span>Tất cả</span>
          </button>
        </div>
      </div>
      <div className="deckFilters">
        <select
          aria-label="Bộ thẻ"
          value={mode}
          onChange={(e) => start(e.target.value, e.target.value === 'extra' ? '' : topic)}
        >
          {modes.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select
          aria-label="Chủ đề"
          value={topic}
          onChange={(e) => start(mode === 'extra' ? 'word' : mode, e.target.value)}
        >
          <option value="">Tất cả chủ đề</option>
          {essays.map((essay) => (
            <option key={essay.n} value={essay.n}>
              {essay.chapter}.{essay.number} · {essay.shortTitle}
            </option>
          ))}
        </select>
        <button
          className="btn"
          disabled={mode === 'guided' || pending.length < 3}
          onClick={() => {
            setUndo(null)
            move({ ...round, pending: [id, ...shuffle(pending.slice(1))] })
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
              Đã ôn {completed}/{ids.length} thẻ
            </span>
            <span>
              {retried.includes(id)
                ? 'Ôn lại trong lượt'
                : status === 'new'
                  ? 'Thẻ mới'
                  : status === 'due'
                    ? 'Đến hạn'
                    : 'Ôn sớm'}
            </span>
          </div>
          <progress aria-label="Tiến độ lượt ôn" max={ids.length} value={completed} />
          <button
            ref={flipButton}
            type="button"
            className={'flashCard' + (revealed ? ' is-flipped' : '')}
            onClick={() => setRevealed((value) => !value)}
            aria-pressed={revealed}
            aria-label={'Lật thẻ. ' + card.title}
          >
            <span className="flashFace flashFront" aria-hidden={revealed}>
              <span className="flashMeta">
                {card.n
                  ? 'Câu ngắn ' + card.n
                  : 'Chương ' + card.chapter + ' · ' + lesson.shortTitle}
              </span>
              <span className="flashQuestion">{card.title}</span>
              <span className="flashTurn">
                <Repeat2 /> Chạm để lật
              </span>
            </span>
            <span className="flashFace flashBack" aria-hidden={!revealed}>
              <span className="flashMeta">Ý cần nhớ</span>
              <span className="flashAnswer">{card.answer}</span>
              <span className="flashTurn">
                <Repeat2 /> Chạm để xem lại câu hỏi
              </span>
            </span>
          </button>
          <span className="flashAnnouncement" aria-live="polite">
            {revealed ? card.answer : ''}
          </span>
          {revealed ? (
            <>
              <div className="ratings">
                {ratings.map(([value, label], index) => (
                  <button
                    key={value}
                    className={'btn ' + (value === 'good' ? 'primary' : '')}
                    onClick={() => rate(value)}
                    aria-keyshortcuts={String(index + 1)}
                  >
                    <strong>{label}</strong>
                    <small>{ratingHint(value)}</small>
                  </button>
                ))}
              </div>
              <CardSource card={card} lesson={lesson} />
            </>
          ) : (
            <p className="flashKeys muted">
              <kbd>Tab</kbd> để chọn, <kbd>Enter</kbd> hoặc <kbd>Space</kbd> để lật
              <span> · </span>
              <kbd>1</kbd>
              <kbd>2</kbd>
              <kbd>3</kbd> để đánh giá
            </p>
          )}
        </>
      ) : (
        <section className="panel finish">
          {ids.length ? (
            <>
              <Check />
              <h3>Đã hoàn thành lượt ôn</h3>
              <p>
                {remembered} nhớ đủ · {partial} nhớ một phần · {forgotten} cần ôn lại
              </p>
            </>
          ) : (
            <>
              <Layers />
              <h3>{mode === 'due' ? 'Bạn đã ôn hết thẻ đến hạn' : 'Không có thẻ phù hợp'}</h3>
              <p>Bạn có thể đổi bộ thẻ hoặc chọn chủ đề khác để tiếp tục.</p>
            </>
          )}
          {(due > 0 || fresh > 0) && (
            <button className="btn primary" onClick={() => start('guided', '')}>
              Lượt đề xuất tiếp theo
              <ArrowRight />
            </button>
          )}
          <button className="btn" onClick={() => start('concepts', topic)}>
            Ôn theo chủ đề
          </button>
        </section>
      )}
      {undo && (
        <button className="textlink revert" onClick={restore}>
          <Undo2 />
          Hoàn tác đánh giá
        </button>
      )}
      <details className="flashHelp">
        <summary>Cách ôn và nguồn kiến thức</summary>
        <p>
          Lượt đề xuất lấy tối đa 16 thẻ, ưu tiên thẻ đến hạn và thêm tối đa 8 thẻ mới. Thẻ quên
          quay lại tối đa một lần trong lượt. Nếu vẫn quên, thẻ đến hạn ngay. Thẻ nhớ một phần được
          hẹn ôn trong vòng một ngày.
        </p>
        <p>
          Khi đến hạn và nhớ đủ, lịch tăng theo các mốc 1, 3, 7, 14 và 30 ngày. Ôn sớm và nhớ đủ giữ
          nguyên ngày đã hẹn. Tiến độ được lưu trong trình duyệt.
        </p>
        <p>
          {conceptCount} thẻ trọng tâm bám theo 15 mục tự luận và {questions.length} thẻ lấy từ ngân
          hàng câu ngắn trong đề cương. Nguồn của từng thẻ xuất hiện khi lật đáp án.
        </p>
      </details>
    </section>
  )
}
