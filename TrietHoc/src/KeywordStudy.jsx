import { useState } from 'react'
import { ArrowRight, BookOpen, EyeOff, Gamepad2, Lightbulb, Search } from 'lucide-react'
import { keywordLessons } from './keywords'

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

export function KeywordSource({ term }) {
  if (term.slide) {
    return (
      <a
        className="textlink keywordSource"
        href={'./slide.pdf#page=' + term.slide}
        target="_blank"
        rel="noreferrer"
      >
        <BookOpen /> Slide {term.slide}
      </a>
    )
  }
  return (
    <a className="textlink keywordSource" href={'#' + term.essay.id}>
      <BookOpen /> Word · {term.section}
    </a>
  )
}

function KeywordCard({ term, recall }) {
  const explanation = (
    <>
      <p>{term.meaning}</p>
      <KeywordSource term={term} />
    </>
  )
  return recall ? (
    <details className="keywordTerm" key={term.id}>
      <summary>
        {term.title}
        <span>Xem nghĩa</span>
      </summary>
      {explanation}
    </details>
  ) : (
    <div className="keywordTerm">
      <h3>{term.title}</h3>
      {explanation}
    </div>
  )
}

export default function KeywordStudy({ target }) {
  const [query, setQuery] = useState('')
  const [chapter, setChapter] = useState('')
  const [topic, setTopic] = useState(Number(target) || 1)
  const [recall, setRecall] = useState(false)
  const lessons = keywordLessons.filter(
    (lesson) => (!chapter || lesson.essay.chapter === Number(chapter)) && matches(lesson, query),
  )
  const lesson = lessons.find((item) => item.essay.n === topic) || lessons[0]

  return (
    <section className="narrow keywordPage">
      <h2>Từ khóa & mẹo nhớ</h2>
      <p className="muted">Nhẩm cụm từ, tự giải thích rồi mở đề cương để kiểm tra.</p>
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
          <article className="panel keywordLesson" key={lesson.essay.id}>
            <div className="tag">
              Chương {lesson.essay.chapter} · Mục {lesson.essay.number}
            </div>
            <h3>{lesson.essay.shortTitle}</h3>
            <div className="rememberCue">
              <span>
                <Lightbulb aria-hidden="true" /> Mẹo nhớ
              </span>
              <strong>{lesson.cue}</strong>
              <p>{lesson.tip}</p>
              {lesson.slide && (
                <a
                  className="textlink"
                  href={'./slide.pdf#page=' + lesson.slide}
                  target="_blank"
                  rel="noreferrer"
                >
                  Đối chiếu slide {lesson.slide}
                </a>
              )}
            </div>
            <div className="row keywordTermHead">
              <h3>Từ khóa</h3>
              <button
                className="btn"
                aria-pressed={recall}
                onClick={() => setRecall((value) => !value)}
              >
                <EyeOff />
                {recall ? 'Hiện tất cả nghĩa' : 'Ẩn nghĩa để tự nhớ'}
              </button>
            </div>
            <div className="keywordTerms">
              {lesson.terms.map((term) => (
                <KeywordCard key={term.id} term={term} recall={recall} />
              ))}
            </div>
            <div className="keywordActions">
              <a className="btn primary" href={'#games/' + lesson.essay.n}>
                <Gamepad2 />
                Chơi chủ đề này
                <ArrowRight />
              </a>
              <a className="textlink" href={'#' + lesson.essay.id}>
                <BookOpen />
                Đọc đề cương
              </a>
            </div>
          </article>
        </div>
      ) : (
        <div className="panel empty">Không tìm thấy từ khóa trong phạm vi đang chọn.</div>
      )}
    </section>
  )
}
