import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CircleHelp,
  Gamepad2,
  Link2,
  X,
} from 'lucide-react'
import { essays, shuffle } from './course'
import { keywordBank, keywordLessons } from './keywords'
import { KeywordSource } from './KeywordStudy'

function chooseTerms(topic, limit) {
  if (topic) {
    return shuffle(keywordBank.filter((term) => term.essay.n === Number(topic))).slice(0, limit)
  }
  return shuffle(keywordLessons)
    .slice(0, limit)
    .map((lesson) => shuffle(lesson.terms)[0])
}

function makeQuiz(terms) {
  return terms.map((term) => {
    const close = keywordLessons[term.essay.n - 1].terms.filter(
      (candidate) => candidate.id !== term.id,
    )
    return { term, options: shuffle([term, ...shuffle(close).slice(0, 3)]) }
  })
}

export default function Games({ target }) {
  const [topic, setTopic] = useState(
    essays.some((essay) => essay.n === Number(target)) ? target : '',
  )
  const [round, setRound] = useState(null)

  function begin(mode) {
    if (mode === 'quiz') {
      setRound({
        mode,
        items: makeQuiz(chooseTerms(topic, 8)),
        index: 0,
        answers: {},
      })
    } else {
      const terms = chooseTerms(topic, 4)
      setRound({
        mode,
        terms,
        meanings: shuffle(terms),
        matched: [],
        selection: null,
        mistake: null,
        errors: 0,
      })
    }
  }

  function playMissed() {
    const missed = round.items
      .filter(({ term }) => round.answers[term.id] !== term.id)
      .map(({ term }) => term)
    setRound({ mode: 'quiz', items: makeQuiz(shuffle(missed)), index: 0, answers: {} })
  }

  function selectMatch(side, id) {
    setRound((current) => {
      if (current.matched.includes(id)) return current
      const selection = current.selection
      if (!selection || selection.side === side) {
        return { ...current, selection: selection?.id === id ? null : { side, id }, mistake: null }
      }
      if (selection.id === id) {
        return { ...current, matched: [...current.matched, id], selection: null, mistake: null }
      }
      return {
        ...current,
        selection: null,
        mistake: { [side]: id, [selection.side]: selection.id },
        errors: current.errors + 1,
      }
    })
  }

  const scope = essays.find((essay) => essay.n === Number(topic))
  return (
    <section className="narrow gamePage">
      <div className="gameHeading">
        <h2>Trò chơi ôn Triết</h2>
        {round && (
          <button className="textlink" onClick={() => setRound(null)}>
            <ArrowLeft /> Đổi trò
          </button>
        )}
      </div>
      {!round ? (
        <>
          <p className="muted">Chọn chủ đề rồi thử nhớ nghĩa của từng từ khóa.</p>
          <label className="gameTopic">
            <span>Chủ đề luyện tập</span>
            <select value={topic} onChange={(event) => setTopic(event.target.value)}>
              <option value="">Tất cả chủ đề</option>
              {essays.map((essay) => (
                <option key={essay.id} value={essay.n}>
                  {essay.chapter}.{essay.number} · {essay.shortTitle}
                </option>
              ))}
            </select>
          </label>
          <div className="gameModes">
            <button className="panel gameMode" onClick={() => begin('quiz')}>
              <span className="gameIcon">
                <CircleHelp aria-hidden="true" />
              </span>
              <strong>Chọn từ khóa</strong>
              <span>
                Đọc phần giải thích và chọn thuật ngữ phù hợp. Xem đáp án ngay sau mỗi câu.
              </span>
              <span className="gameStart">
                Bắt đầu <ArrowRight />
              </span>
            </button>
            <button className="panel gameMode" onClick={() => begin('match')}>
              <span className="gameIcon">
                <Link2 aria-hidden="true" />
              </span>
              <strong>Ghép cặp</strong>
              <span>Nối 4 từ khóa với 4 ý nghĩa. Chơi theo nhịp của bạn.</span>
              <span className="gameStart">
                Bắt đầu <ArrowRight />
              </span>
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="muted gameScope">{scope?.shortTitle || 'Tất cả chủ đề'}</p>
          {round.mode === 'quiz' ? (
            <Quiz
              round={round}
              update={setRound}
              onRetry={playMissed}
              onRestart={() => begin('quiz')}
              studyLink={topic ? '#keywords/' + topic : '#keywords'}
            />
          ) : (
            <Match
              round={round}
              onPick={selectMatch}
              onRestart={() => begin('match')}
              studyLink={topic ? '#keywords/' + topic : '#keywords'}
            />
          )}
        </>
      )}
    </section>
  )
}

function Quiz({ round, update, onRetry, onRestart, studyLink }) {
  const { items, index, answers } = round
  if (index === items.length) {
    const correct = items.filter(({ term }) => answers[term.id] === term.id).length
    return (
      <div className="panel gameResult">
        <CheckCircle2 aria-hidden="true" />
        <h3>
          Đúng {correct}/{items.length} câu
        </h3>
        {correct < items.length && (
          <button className="btn primary" onClick={onRetry}>
            Luyện lại {items.length - correct} câu sai
          </button>
        )}
        <button className="btn" onClick={onRestart}>
          Chơi lượt mới
        </button>
        <a className="textlink" href={studyLink}>
          Xem từ khóa <ArrowRight />
        </a>
      </div>
    )
  }
  const { term, options } = items[index]
  const answer = answers[term.id]
  return (
    <div className="panel quizBoard" key={term.id}>
      <div className="row gameBoardHeader">
        <h3>Chọn từ khóa</h3>
        <span>
          Câu {index + 1}/{items.length}
        </span>
      </div>
      <progress
        aria-label="Tiến độ trả lời"
        value={index + Number(Boolean(answer))}
        max={items.length}
      />
      <p className="quizMeaning">{term.meaning}</p>
      <div className="quizOptions">
        {options.map((option, position) => {
          const correct = answer && option.id === term.id
          const incorrect = answer === option.id && !correct
          return (
            <button
              key={option.id}
              className={correct ? 'gameCorrect' : incorrect ? 'gameIncorrect' : ''}
              disabled={Boolean(answer)}
              onClick={() =>
                update((current) => ({
                  ...current,
                  answers: { ...current.answers, [term.id]: option.id },
                }))
              }
            >
              <span>{String.fromCharCode(65 + position)}</span>
              <strong>{option.title}</strong>
              {correct ? (
                <Check aria-label="Đáp án đúng" />
              ) : (
                incorrect && <X aria-label="Đã chọn sai" />
              )}
            </button>
          )
        })}
      </div>
      {answer && (
        <div className="gameFeedback">
          <div role="status">
            <strong>{answer === term.id ? 'Chính xác' : 'Đáp án đúng là ' + term.title}</strong>
            {answer !== term.id && (
              <p>
                <b>{options.find((option) => option.id === answer).title}</b> ·{' '}
                {options.find((option) => option.id === answer).meaning}
              </p>
            )}
            <KeywordSource term={term} />
          </div>
          <button
            className="btn primary"
            onClick={() => update((current) => ({ ...current, index: current.index + 1 }))}
          >
            {index + 1 === items.length ? 'Xem kết quả' : 'Câu tiếp theo'}
            <ArrowRight />
          </button>
        </div>
      )}
    </div>
  )
}

function Match({ round, onPick, onRestart, studyLink }) {
  const { terms, meanings, matched, selection, mistake, errors } = round
  const finished = matched.length === terms.length

  function tile(term, side, text) {
    const matchedAlready = matched.includes(term.id)
    const selected = selection?.id === term.id && selection.side === side
    const wrong = mistake?.[side] === term.id
    return (
      <button
        key={term.id}
        className={matchedAlready ? 'gameCorrect' : wrong ? 'gameIncorrect' : ''}
        disabled={matchedAlready}
        aria-pressed={selected}
        onClick={() => onPick(side, term.id)}
      >
        <span>{text}</span>
        {matchedAlready && <Check aria-label="Đã ghép đúng" />}
      </button>
    )
  }

  return (
    <div className="panel matchBoard">
      <div className="row gameBoardHeader">
        <h3>Ghép cặp</h3>
        <span>
          {matched.length}/{terms.length} cặp
        </span>
      </div>
      <p className="muted matchStatus" role="status">
        {finished
          ? 'Hoàn thành · ' + errors + ' lần ghép sai'
          : mistake
            ? 'Cặp này chưa đúng. Chọn hai ô khác để thử lại.'
            : selection
              ? selection.side === 'term'
                ? 'Chọn nghĩa tương ứng.'
                : 'Chọn từ khóa tương ứng.'
              : 'Chọn một ô ở mỗi cột. Bạn có thể bắt đầu từ cột bất kỳ.'}
      </p>
      <div className="matchColumns">
        <div className="matchTerms">
          <h4>Từ khóa</h4>
          {terms.map((term) => tile(term, 'term', term.title))}
        </div>
        <div className="matchMeanings">
          <h4>Ý nghĩa</h4>
          {meanings.map((term) => tile(term, 'meaning', term.meaning))}
        </div>
      </div>
      {finished && (
        <>
          <details className="matchSources">
            <summary>Nguồn đối chiếu</summary>
            {terms.map((term) => (
              <div key={term.id}>
                <strong>{term.title}</strong>
                <KeywordSource term={term} />
              </div>
            ))}
          </details>
          <div className="keywordActions">
            <button className="btn primary" onClick={onRestart}>
              Chơi lượt mới
              <ArrowRight />
            </button>
            <a className="textlink" href={studyLink}>
              Xem từ khóa
            </a>
          </div>
        </>
      )}
    </div>
  )
}
