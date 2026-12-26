import { useEffect, useState, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  History,
  Timer,
  Send,
  ClipboardCheck,
} from 'lucide-react'
import { makeExam, byId } from './course'
import { Outline, Reading, SourceAnswer, Writing } from './StudyTools'

function clock(seconds) {
  return [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':')
}
function date(ms) {
  return new Date(ms).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })
}
function score(exam) {
  const total = Object.values(exam.marks).reduce((a, b) => a + b, 0)
  return total.toLocaleString('vi-VN') + '/10'
}
const label = (i) => (i === 10 ? 'Tự luận' : 'Câu ' + (i + 1))

export default function Exam({ data, update, historyOnly }) {
  const { exam, history } = data
  const [active, setActive] = useState(null)
  const result = history.find((h) => h.start === active)
  function submit(auto) {
    const finished = { ...exam, submitted: Math.min(Date.now(), exam.end), auto }
    update({ exam: null, history: [finished, ...history] })
    location.hash = 'exam'
    setActive(exam.start)
    window.scrollTo(0, 0)
  }
  if (exam)
    return (
      <Session
        exam={exam}
        patch={(values) => update({ exam: { ...exam, ...values } })}
        submit={submit}
      />
    )
  if (result)
    return (
      <Review
        result={result}
        back={() => {
          setActive(null)
          window.scrollTo(0, 0)
        }}
        mark={(id, v) => {
          const marks = { ...result.marks }
          if (v === '') delete marks[id]
          else marks[id] = Number(v)
          update({ history: history.map((h) => (h.start === active ? { ...result, marks } : h)) })
        }}
      />
    )
  return (
    <section className="narrow">
      {historyOnly ? (
        <a className="textlink" href="#exam">
          <ArrowLeft />
          Về trang thi thử
        </a>
      ) : (
        <div className="panel paper">
          <span className="tag">Thi thử cuối kỳ · 90 phút</span>
          <h2>Triết học Mác – Lênin</h2>
          <div className="row examPart">
            <strong>Phần 1 · 10 câu trả lời ngắn</strong>
            <span>10 × 0,5 = 5 điểm</span>
          </div>
          <div className="row examPart">
            <strong>Phần 2 · 1 câu tự luận</strong>
            <span>1 × 5 = 5 điểm</span>
          </div>
          <p>
            Web tạo đề luyện ngẫu nhiên từ 3 chương theo phạm vi trong ảnh đề cương. Bạn làm bài
            không sử dụng tài liệu và tự chấm sau khi nộp. Ảnh đề cương quy định 90 phút làm bài,
            không kể thời gian phát đề.
          </p>
          <p className="muted">
            Đồng hồ chạy liên tục kể cả khi đóng trang. Bài được lưu trên trình duyệt này và tự nộp
            khi hết giờ.
          </p>
          <button
            className="btn primary"
            onClick={() => {
              update({ exam: makeExam() })
              window.scrollTo(0, 0)
            }}
          >
            Bắt đầu làm bài
            <ArrowRight />
          </button>
        </div>
      )}
      <h3 className="related">
        <History />
        Lịch sử thi thử
      </h3>
      <div className="panel listing">
        {!history.length ? (
          <p className="muted">Chưa có bài thi nào.</p>
        ) : (
          history.map((h) => (
            <button
              className="row previous"
              key={h.start}
              onClick={() => {
                setActive(h.start)
                window.scrollTo(0, 0)
              }}
            >
              <span>{date(h.start)}</span>
              <span>
                {Object.keys(h.marks).length === 11 ? score(h) : 'Tự chấm'}
                <ChevronRight />
              </span>
            </button>
          ))
        )}
      </div>
    </section>
  )
}

function Session({ exam, patch, submit }) {
  const [time, setTime] = useState(Date.now)
  const [confirm, setConfirm] = useState(false)
  const modal = useRef(null)
  const { index, ids, answers, end } = exam
  const left = Math.max(0, Math.ceil((end - time) / 1000))
  const id = ids[index],
    item = byId[id]
  const completed = ids.filter((i) => answers[i]?.trim()).length
  useEffect(() => {
    const timer = setInterval(() => setTime(Date.now()), 500)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    if (left === 0) submit(true)
  }, [left])
  useEffect(() => {
    if (confirm) modal.current.showModal()
  }, [confirm])
  function jump(index) {
    patch({ index })
    window.scrollTo(0, 0)
  }
  return (
    <section className="narrow">
      <div className="row examHead">
        <strong className={left <= 300 ? 'urgent' : ''}>
          <Timer />
          {clock(left)}
        </strong>
        <span>{completed}/11 câu</span>
        <button className="btn primary" onClick={() => setConfirm(true)}>
          <Send />
          Nộp bài
        </button>
      </div>
      <div className="steps">
        {ids.map((q, i) => (
          <button
            key={q}
            aria-label={label(i)}
            className={index === i ? 'current' : answers[q]?.trim() ? 'answered' : ''}
            onClick={() => jump(i)}
          >
            {i === 10 ? 'Tự luận' : i + 1}
          </button>
        ))}
      </div>
      <article className="panel paper">
        <span className="tag">
          Phần {index === 10 ? '2' : '1'} · {label(index)} · {index === 10 ? '5' : '0,5'} điểm
        </span>
        <h2>{item.prompt || item.title}</h2>
        <Writing
          key={id}
          value={answers[id]}
          essay={!!item.prompt}
          onChange={(v) => {
            if (Date.now() < end) patch({ answers: { ...answers, [id]: v } })
            else submit(true)
          }}
        />
        <div className="row">
          <button className="btn" disabled={!index} onClick={() => jump(index - 1)}>
            <ChevronLeft />
            Câu trước
          </button>
          {index < 10 ? (
            <button className="btn primary" onClick={() => jump(index + 1)}>
              Câu sau
              <ChevronRight />
            </button>
          ) : (
            <button className="btn primary" onClick={() => setConfirm(true)}>
              Nộp bài
              <Check />
            </button>
          )}
        </div>
      </article>
      {confirm && (
        <dialog className="panel" ref={modal} onCancel={() => setConfirm(false)}>
          <h2>Nộp bài thi?</h2>
          <p>
            {completed === 11
              ? 'Đã trả lời đủ 11 câu.'
              : 'Còn ' + (11 - completed) + ' câu chưa trả lời.'}{' '}
            Bạn không thể sửa bài sau khi nộp.
          </p>
          <div className="actions">
            <button className="btn" onClick={() => setConfirm(false)}>
              Làm tiếp
            </button>
            <button className="btn primary" onClick={() => submit(false)}>
              Xác nhận nộp
            </button>
          </div>
        </dialog>
      )}
    </section>
  )
}

function Review({ result, mark, back }) {
  const { start, submitted, marks, answers, ids, auto } = result
  const graded = Object.keys(marks).length
  return (
    <section className="narrow review">
      <button className="textlink" onClick={back}>
        <ArrowLeft />
        Thi thử và lịch sử
      </button>
      <div className="row related">
        <h2>{auto ? 'Đã hết giờ' : 'Bài đã nộp'}</h2>
        <h2>{score(result)}</h2>
      </div>
      <p className="muted">
        {date(start)} · Thời gian làm bài {clock(Math.floor((submitted - start) / 1000))}
      </p>
      <p>Đối chiếu từng câu và tự cho điểm. Điểm tạm tính theo {graded}/11 câu đã chấm.</p>
      <div className="stack">
        {ids.map((id, i) => {
          const item = byId[id]
          return (
            <article className="panel paper" key={id}>
              <div className="row">
                <span className="tag">{label(i)}</span>
                <select
                  aria-label={'Điểm ' + label(i)}
                  value={marks[id] ?? ''}
                  onChange={(e) => mark(id, e.target.value)}
                >
                  <option value="">Tự chấm</option>
                  {Array.from({ length: i === 10 ? 21 : 3 }, (_, j) => (
                    <option key={j} value={j / 4}>
                      {(j / 4).toLocaleString('vi-VN')} điểm
                    </option>
                  ))}
                </select>
              </div>
              <h3>{item.prompt || item.title}</h3>
              <p className="written">{answers[id]?.trim() || 'Chưa trả lời'}</p>
              {item.prompt ? (
                <>
                  <h3>Dàn ý đối chiếu</h3>
                  <Outline item={item} />
                  <details>
                    <summary>Bài trong đề cương Word</summary>
                    <Reading item={item} />
                  </details>
                </>
              ) : (
                <SourceAnswer item={item} />
              )}
            </article>
          )
        })}
      </div>
      <div className="row related">
        <button className="btn primary" onClick={back}>
          <ClipboardCheck />
          Về lịch sử thi thử
        </button>
        <h2>{score(result)}</h2>
      </div>
    </section>
  )
}
