import { useState } from 'react'
import { FileText, ArrowUpRight, Layers, Lightbulb } from 'lucide-react'
import { essays } from './course'

export function Outline({ item }) {
  return (
    <div className="outline">
      <p className="muted">Dàn ý tóm tắt theo đề cương Word và các trang slide dẫn bên dưới.</p>
      <ol>
        {item.outline.map((line, i) => (
          <li key={line}>
            <strong>{item.lesson.titles[i]}</strong>
            {line}
          </li>
        ))}
      </ol>
      <div className="example">
        <strong>Ví dụ luyện tập</strong>
        {item.example}
      </div>
      <div className="note">
        <strong>
          <Lightbulb />
          Điểm cần nhớ
        </strong>
        {item.lesson.note}
      </div>
      {item.pages.split(', ').map((part) => (
        <a
          key={part}
          className="textlink"
          href={'./slide.pdf#page=' + parseInt(part, 10)}
          target="_blank"
          rel="noreferrer"
        >
          <FileText />
          Slide {part}
          <ArrowUpRight />
        </a>
      ))}
    </div>
  )
}

export function Recall({ item, checked, setChecked }) {
  const cues = [...item.lesson.titles, 'Ví dụ vận dụng']
  const answers = [...item.outline, item.example]
  return (
    <div className="recall">
      <p>Thử nói lại từng ý trước khi mở gợi ý. Đánh dấu những ý bạn đã tự trình bày được.</p>
      <div className="row">
        <strong>Tự kiểm tra dàn ý</strong>
        <span>
          {checked.length}/{cues.length} ý
        </span>
      </div>
      <progress max={cues.length} value={checked.length} />
      {checked.length > 0 && (
        <button className="textlink" onClick={() => setChecked([])}>
          Bỏ đánh dấu các ý
        </button>
      )}
      {cues.map((cue, i) => (
        <div className="cue" key={cue}>
          <input
            type="checkbox"
            aria-label={'Đã nhớ ' + cue}
            checked={checked.includes(i)}
            onChange={(e) =>
              setChecked(e.target.checked ? [...checked, i] : checked.filter((n) => n !== i))
            }
          />
          <details>
            <summary>{cue}</summary>
            <p>{answers[i]}</p>
          </details>
        </div>
      ))}
      <h3 className="related">Bạn giải thích được không?</h3>
      {item.lesson.pairs.map((q) => (
        <details key={q.id}>
          <summary>{q.title}</summary>
          <p>{q.answer}</p>
        </details>
      ))}
      <a href={'#cards/' + item.n} className="btn primary">
        <Layers />
        Ôn thẻ chủ đề này
      </a>
    </div>
  )
}

export function Reading({ item, sectionNumber = 1 }) {
  const { title, sections } = item.source
  const initial = sectionNumber >= 1 && sectionNumber <= sections.length ? sectionNumber - 1 : 0
  const [open, setOpen] = useState([initial])
  const all = open.length === sections.length
  const sourceReminder = essaySourceReminders[item.id]
  return (
    <div className="article sourceReading">
      <p className="sourceHeading">
        <strong>{title}</strong>
      </p>
      <p className="muted">
        Nội dung trích từ Đề cương Triết học 2026. Các đoạn ngắt trang đã được nối lại.
      </p>
      <a className="textlink" href="./de-cuong.docx" download="Đề cương Triết học 2026.docx">
        <FileText /> Tải Word gốc
      </a>
      <button className="textlink" onClick={() => setOpen(all ? [] : sections.map((s, i) => i))}>
        {all ? 'Thu gọn tất cả' : 'Đọc toàn bài'}
      </button>
      {sections.map(({ heading, paragraphs }, i) => (
        <details key={i} open={open.includes(i)}>
          <summary
            onClick={(e) => {
              e.preventDefault()
              setOpen(open.includes(i) ? open.filter((n) => n !== i) : [...open, i])
            }}
          >
            {heading || 'Mở đầu'}
          </summary>
          {paragraphs.map((line, j) => (
            <p key={j}>{line}</p>
          ))}
        </details>
      ))}
      {sourceReminder && (
        <div className="note">
          <strong>Đối chiếu với slide</strong>
          <div>{sourceReminder.text}</div>
          <a
            className="textlink"
            href={'./slide.pdf#page=' + sourceReminder.page}
            target="_blank"
            rel="noreferrer"
          >
            Xem slide {sourceReminder.page} <ArrowUpRight />
          </a>
        </div>
      )}
    </div>
  )
}

const essaySourceReminders = {
  e6: {
    page: 175,
    text: 'Slide 175 liệt kê tính khách quan, phổ biến và đa dạng. Phần tự luận Word còn có mục tính kế thừa.',
  },
  e9: {
    page: 251,
    text: 'Trong phần ý nghĩa phương pháp luận của Word, một ví dụ xã hội được ghi bằng chuỗi từ ngắn và thiếu giải thích. Slide 251 minh họa bước nhảy bằng nước sôi, có thể dùng để đối chiếu.',
  },
  e14: {
    page: 335,
    text: 'Bài tự luận Word nêu ba đặc trưng. Slide 335 liệt kê thêm chủ quyền quốc gia và quyền ban hành, thực hiện pháp luật.',
  },
}

export function SourceAnswer({ item }) {
  return (
    <div className="example sourceAnswer">
      <strong>Đáp án trong đề cương Word</strong>
      <div>{item.answer}</div>
      {item.sourceNote && (
        <div className="sourceNote">
          <strong>Đối chiếu tài liệu</strong>
          <div>{item.sourceNote}</div>
          {item.topic && (
            <a className="textlink" href={'#' + essays[item.topic - 1].id}>
              Xem bài liên quan <ArrowUpRight />
            </a>
          )}
          {item.n === 58 && (
            <a className="textlink" href="./slide.pdf#page=338" target="_blank" rel="noreferrer">
              Xem slide 338 <ArrowUpRight />
            </a>
          )}
        </div>
      )}
    </div>
  )
}
export function Writing({ value = '', onChange, essay }) {
  return (
    <div className="writing">
      <textarea
        aria-label="Bài làm"
        rows={essay ? 12 : 5}
        placeholder={essay ? 'Viết bài tự luận của bạn tại đây…' : 'Nhập câu trả lời của bạn…'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <small>{value.trim() ? value.trim().split(/\s+/).length : 0} từ</small>
    </div>
  )
}
