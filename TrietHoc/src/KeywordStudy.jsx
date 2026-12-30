import { useState } from 'react'
import { ArrowRight, BookOpen, Gamepad2, Lightbulb, RotateCcw, Search } from 'lucide-react'
import { keywordLessons } from './keywords'
import { cardRating, cardStatus, daysUntil } from './flashcards'

function normalize(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
}

function matches(lesson, value) {
  const text = [
    lesson.essay.title,
    lesson.cue,
    ...lesson.terms.flatMap((term) => [term.title, term.meaning]),
  ].join(' ')
  return normalize(text).includes(normalize(value.trim()))
}

const slideHref = (page) => './slide.pdf#page=' + page

export function KeywordSource({ term }) {
  return (
    <span className="keywordReferences">
      <a className="textlink keywordSource" href={'#' + term.essay.id + '/' + term.sectionNumber}>
        <BookOpen /> Word · {term.section}
      </a>
      {term.slide && (
        <a
          className="textlink keywordSource"
          href={slideHref(term.slide)}
          target="_blank"
          rel="noreferrer"
        >
          Slide {term.slide}
        </a>
      )}
    </span>
  )
}

function StudyNotes({ lesson, onRecall }) {
  return (
    <>
      <div className="rememberCue">
        <span>
          <Lightbulb aria-hidden="true" /> Mẹo nhớ mạch bài
        </span>
        <strong>{lesson.cue}</strong>
        <p>{lesson.tip}</p>
        {lesson.slide && (
          <a className="textlink" href={slideHref(lesson.slide)} target="_blank" rel="noreferrer">
            Đối chiếu slide {lesson.slide}
          </a>
        )}
      </div>
      <div className="row keywordTermHead">
        <h3>Ý cần nắm</h3>
        <span className="muted">{lesson.terms.length} từ khóa</span>
      </div>
      {lesson.terms.map((term) => (
        <div className="keywordTerm" key={term.id}>
          <h3>{term.title}</h3>
          <p>{term.meaning}</p>
          <KeywordSource term={term} />
        </div>
      ))}
      <button className="btn primary" onClick={onRecall}>
        Bắt đầu tự nhớ
        <ArrowRight />
      </button>
    </>
  )
}

function orderedTerms(terms, reviews) {
  const now = Date.now()
  const due = terms.filter((term) => cardStatus(reviews[term.id], now) === 'due')
  const fresh = terms.filter((term) => cardStatus(reviews[term.id], now) === 'new')
  return [...due, ...fresh]
}

function RecallSession({ lesson, reviews, onReview, onApply }) {
  const [round, setRound] = useState(() => orderedTerms(lesson.terms, reviews))
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [show, setShow] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [missed, setMissed] = useState([])
  const term = round[index]

  function resetCard() {
    setAnswer('')
    setShow(false)
    setReceipt(null)
  }

  function start(terms) {
    setRound(terms)
    setIndex(0)
    setMissed([])
    resetCard()
  }

  function rate(rating) {
    if (!show || receipt) return
    const now = Date.now()
    const previous = reviews[term.id]
    const review = cardRating(previous, rating, now)
    if (rating === 'again') setMissed((items) => [...items, term])
    onReview(term.id, review)
    const message =
      rating === 'again'
        ? 'Từ này sẽ được đưa vào danh sách cần ôn lại.'
        : review === previous
          ? 'Web giữ nguyên lịch ôn vì bạn đang ôn sớm.'
          : 'Ôn lại sau ' + daysUntil(review, now) + ' ngày.'
    setReceipt(message)
  }

  if (!term)
    return (
      <div className="keywordStepBody">
        <h3>{round.length ? 'Đã xong lượt tự nhớ' : 'Chủ đề này đã hết từ đến hạn'}</h3>
        <p className="muted">
          {round.length
            ? `Bạn tự đánh giá nhớ đủ ${round.length - missed.length}/${round.length} từ.`
            : 'Bạn có thể tự nhớ lại toàn bộ hoặc làm câu vận dụng.'}
        </p>
        <div className="keywordActions">
          {missed.length > 0 && (
            <button className="btn" onClick={() => start(missed)}>
              <RotateCcw />
              Ôn lại {missed.length} từ còn thiếu
            </button>
          )}
          {!round.length && (
            <button className="btn" onClick={() => start(lesson.terms)}>
              Ôn cả chủ đề
            </button>
          )}
          <button className="btn primary" onClick={onApply}>
            Làm câu vận dụng
            <ArrowRight />
          </button>
        </div>
      </div>
    )

  return (
    <div className="keywordStepBody">
      <div className="row keywordTermHead">
        <h3>Tự giải thích từ khóa</h3>
        <span className="muted">
          {index + 1}/{round.length}
        </span>
      </div>
      <progress
        aria-label="Tiến độ tự nhớ"
        value={index + Number(Boolean(receipt))}
        max={round.length}
      />
      <div className="keywordPrompt">
        <h4>{term.title}</h4>
        <p>
          Nói hoặc viết nghĩa bằng lời của bạn. Nếu bí, hãy thử nêu một điểm giúp phân biệt từ này
          với khái niệm gần nhất.
        </p>
      </div>
      <textarea
        className="keywordResponse"
        rows={3}
        aria-label="Câu tự giải thích"
        placeholder="Viết nháp từ trí nhớ, hoặc nói thành tiếng…"
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
      />
      {!show && (
        <button className="btn primary" onClick={() => setShow(true)}>
          Đối chiếu ý chính
        </button>
      )}
      {show && (
        <>
          <div className="keywordFeedback">
            <b>Ý chính để đối chiếu</b>
            <p>{term.meaning}</p>
            <KeywordSource term={term} />
          </div>
          {receipt ? (
            <>
              <p className="muted" role="status">
                {receipt}
              </p>
              <button
                className="btn primary"
                onClick={() => {
                  setIndex(index + 1)
                  resetCard()
                }}
              >
                {index + 1 === round.length ? 'Kết thúc lượt' : 'Từ khóa tiếp theo'}
                <ArrowRight />
              </button>
            </>
          ) : (
            <>
              <p className="muted">
                Chọn “Đã tự giải thích được” nếu bạn nêu được ý cốt lõi và giữ đúng quan hệ giữa các
                khái niệm.
              </p>
              <div className="keywordActions">
                <button className="btn" onClick={() => rate('again')}>
                  Còn thiếu ý
                </button>
                <button className="btn primary" onClick={() => rate('good')}>
                  Đã tự giải thích được
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

function ApplyLesson({ lesson }) {
  const [answer, setAnswer] = useState('')
  const [show, setShow] = useState(false)
  const { prompt, points, slide } = lesson.exercise
  return (
    <div className="keywordStepBody">
      <h3>Tình huống vận dụng</h3>
      <p className="keywordPrompt">{prompt}</p>
      <p className="muted">
        Chọn khái niệm phù hợp, giải thích vì sao rồi áp dụng vào chi tiết trong đề.
      </p>
      <textarea
        className="keywordResponse"
        rows={4}
        aria-label="Câu trả lời tình huống"
        placeholder="Thử trả lời trong 2–3 câu…"
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
      />
      {!show ? (
        <button className="btn primary" onClick={() => setShow(true)}>
          Đối chiếu lời giải
        </button>
      ) : (
        <div className="keywordFeedback">
          <b>Những ý cần có</b>
          <ul>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <a className="textlink" href={slideHref(slide)} target="_blank" rel="noreferrer">
            <BookOpen />
            Slide {slide}
          </a>
        </div>
      )}
      <div className="keywordActions">
        <a className="textlink" href={'#' + lesson.essay.id}>
          <BookOpen />
          Mở chủ đề tự luận
        </a>
        <a className="textlink" href={'#games/' + lesson.essay.n}>
          <Gamepad2 />
          Ôn nhanh bằng trò chơi
        </a>
      </div>
    </div>
  )
}

function MethodSources() {
  return (
    <details className="panel keywordSources">
      <summary>Nguồn kiến thức và phương pháp học</summary>
      <p>
        Ý chính được tóm từ đề cương Word và PDF bài giảng của lớp. Mỗi từ có liên kết đến mục Word
        hoặc slide liên quan. Mẹo nhớ và tình huống được biên soạn để luyện tập. Khi hai nguồn liệt
        kê khác nhau, đọc theo nguồn được hỏi, chẳng hạn slide 175 và 335.
      </p>
      <ul>
        <li>
          Tự trả lời trước khi mở đáp án giúp luyện gợi nhớ.{' '}
          <a href="https://pubmed.ncbi.nlm.nih.gov/16507066/" target="_blank" rel="noreferrer">
            Roediger &amp; Karpicke, 2006
          </a>
        </li>
        <li>
          Lịch ôn chia việc học thành nhiều lượt. Mốc ngày là lựa chọn của web, dựa trên nguyên tắc
          ôn ngắt quãng.{' '}
          <a href="https://doi.org/10.1177/1529100612453266" target="_blank" rel="noreferrer">
            Dunlosky và cộng sự, 2013
          </a>
        </li>
        <li>
          Câu vận dụng giúp thử cách dùng khái niệm trong tình huống khác.{' '}
          <a href="https://pubmed.ncbi.nlm.nih.gov/20804289/" target="_blank" rel="noreferrer">
            Butler, 2010
          </a>
        </li>
      </ul>
      <div className="keywordReferences">
        <a className="textlink" href="./de-cuong.docx" download>
          <BookOpen />
          Đề cương Triết học 2026
        </a>
        <a className="textlink" href="./slide.pdf" target="_blank" rel="noreferrer">
          <BookOpen />
          Slide Học phần Triết học Mác – Lênin
        </a>
      </div>
    </details>
  )
}

function KeywordLesson({ lesson, reviews, onReview, startInRecall }) {
  const [step, setStep] = useState(startInRecall ? 'recall' : 'study')
  const pending = orderedTerms(lesson.terms, reviews)
  const due = pending.filter((term) => reviews[term.id]).length
  const phases = [
    ['study', 'Nắm ý'],
    ['recall', 'Tự nhớ'],
    ['apply', 'Vận dụng'],
  ]
  return (
    <article className="panel keywordLesson">
      <div className="tag">
        Chương {lesson.essay.chapter} · Mục {lesson.essay.number}
      </div>
      <h3>{lesson.essay.shortTitle}</h3>
      <div className="keywordPhases" aria-label="Các bước học">
        {phases.map(([id, label], i) => (
          <button key={id} aria-pressed={step === id} onClick={() => setStep(id)}>
            <span>{i + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <p className="muted keywordProgress" aria-live="polite">
        {due} từ đến hạn · {pending.length - due} từ chưa học
      </p>
      {step === 'study' && <StudyNotes lesson={lesson} onRecall={() => setStep('recall')} />}
      {step === 'recall' && (
        <RecallSession
          lesson={lesson}
          reviews={reviews}
          onReview={onReview}
          onApply={() => setStep('apply')}
        />
      )}
      {step === 'apply' && <ApplyLesson lesson={lesson} />}
    </article>
  )
}

export default function KeywordStudy({ target, reviews, onReview, startInRecall }) {
  const [query, setQuery] = useState('')
  const [chapter, setChapter] = useState('')
  const [topic, setTopic] = useState(Number(target) || 1)
  const lessons = keywordLessons.filter(
    (lesson) => (!chapter || lesson.essay.chapter === Number(chapter)) && matches(lesson, query),
  )
  const lesson = lessons.find((item) => item.essay.n === topic) || lessons[0]
  const now = Date.now()
  const dueByTopic = keywordLessons.map((item) => ({
    topic: item.essay.n,
    due: item.terms.filter((term) => cardStatus(reviews[term.id], now) === 'due').length,
  }))
  const nextDue = dueByTopic.find((item) => item.due > 0)
  const dueCount = dueByTopic.reduce((total, item) => total + item.due, 0)
  return (
    <section className="narrow keywordPage">
      <div className="keywordTop">
        <h2>Từ khóa & mẹo nhớ</h2>
        {nextDue && !(startInRecall && Number(target) === nextDue.topic) && (
          <a className="btn" href={'#keywords/' + nextDue.topic + '/recall'}>
            <RotateCcw />
            Ôn {dueCount} từ đến hạn
          </a>
        )}
      </div>
      <p className="muted">
        Nhớ từ khóa trong mạch bài, tự giải thích rồi thử dùng vào tình huống mới.
      </p>
      <div className="keywordFilters">
        <label className="search">
          <Search aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Tìm từ khóa hoặc chủ đề"
            placeholder="Tìm từ khóa hoặc chủ đề"
          />
        </label>
        <select
          aria-label="Chương"
          value={chapter}
          onChange={(event) => setChapter(event.target.value)}
        >
          <option value="">Tất cả chương</option>
          {[1, 2, 3].map((number) => (
            <option key={number} value={number}>
              Chương {number}
            </option>
          ))}
        </select>
      </div>
      {lesson ? (
        <div className="keywordLayout">
          <div className="keywordTopics panel" aria-label="Chủ đề">
            {lessons.map(({ essay }) => (
              <button
                key={essay.id}
                aria-pressed={lesson.essay.n === essay.n}
                onClick={() => setTopic(essay.n)}
              >
                <span>
                  {essay.chapter}.{essay.number}
                </span>
                {essay.shortTitle}
              </button>
            ))}
          </div>
          <select
            className="keywordTopicSelect"
            aria-label="Chủ đề"
            value={lesson.essay.n}
            onChange={(event) => setTopic(Number(event.target.value))}
          >
            {lessons.map(({ essay }) => (
              <option key={essay.id} value={essay.n}>
                {essay.chapter}.{essay.number} · {essay.shortTitle}
              </option>
            ))}
          </select>
          <KeywordLesson
            key={lesson.essay.id}
            lesson={lesson}
            reviews={reviews}
            onReview={onReview}
            startInRecall={startInRecall && lesson.essay.n === Number(target)}
          />
        </div>
      ) : (
        <div className="panel empty">Không tìm thấy từ khóa trong phạm vi đang chọn.</div>
      )}
      <MethodSources />
    </section>
  )
}
