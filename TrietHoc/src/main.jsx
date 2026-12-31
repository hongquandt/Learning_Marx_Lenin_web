import { useState, useEffect, createContext, useContext } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BookOpen,
  Bookmark,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Clock3,
  LayoutGrid,
  PenLine,
  ClipboardList,
  ListChecks,
  Moon,
  Sun,
  Search,
  Check,
  CheckCircle2,
  FileText,
  FileDown,
  ArrowUpRight,
  ArrowLeft,
  X,
  ChartNoAxesColumn,
  LibraryBig,
  SquarePen,
  List,
  Eye,
  EyeOff,
  NotebookPen,
  History,
  ScrollText,
  Layers,
  Brain,
  Gamepad2,
  Lightbulb,
} from 'lucide-react'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import './styles.css'
import { chapters, essays, questions, bank, byId } from './course'
import Exam from './Exam'
import { EssayFeedback } from './EssayFeedback'
import { Outline, Writing, Recall, Reading, SourceAnswer } from './StudyTools'
import Cards from './Cards'
import { dueCount, flashcards } from './flashcards'
import Slides from './Slides'
import KeywordStudy from './KeywordStudy'
import Games from './Games'
import CatFooter from './CatFooter'
import './learn.css'
import './practice-games.css'

const Study = createContext(null)
const nav = [
  ['home', 'Tổng quan', LayoutGrid],
  ['study', 'Ôn tập', BookOpen],
  ['exam', 'Thi thử', ClipboardList],
]
const studyGroups = [
  {
    title: 'Học theo đề cương',
    links: [
      ['essay', 'Tự luận', SquarePen, 'Đề cương Word, dàn ý và luyện viết'],
      ['short', 'Câu hỏi ngắn', ListChecks, '60 câu kèm đáp án'],
      ['keywords', 'Từ khóa & mẹo nhớ', Lightbulb, 'Nắm ý, tự nhớ và vận dụng'],
    ],
  },
  {
    title: 'Luyện nhớ',
    links: [
      ['cards', 'Thẻ nhớ', Layers, 'Lật thẻ và ôn theo lịch'],
      ['games', 'Trò chơi', Gamepad2, 'Chọn từ khóa và ghép cặp'],
    ],
  },
]
const studyRoutes = new Set([
  'study',
  'slides',
  ...studyGroups.flatMap(({ links }) => links.map(([id]) => id)),
])

const initial = {
  done: [],
  saved: [],
  drafts: {},
  graded: {},
  last: null,
  dark: false,
  exam: null,
  history: [],
  schedule: {},
  recall: {},
  studyRound: null,
  keywordReviews: {},
}
const key = 'on-triet-2026-v1'
function read() {
  try {
    return { ...initial, ...JSON.parse(localStorage.getItem(key)) }
  } catch {
    return initial
  }
}
function current() {
  return location.hash.slice(1) || 'home'
}
const pad = (n) => String(n).padStart(2, '0')
const normalize = (str) =>
  str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
const matches = (item, query) =>
  normalize(
    [
      item.title,
      item.shortTitle,
      item.prompt,
      item.answer,
      ...(item.outline || []),
      item.lesson?.note,
      ...(item.lesson?.pairs.map((q) => q.title) || []),
      chapters[item.chapter - 1],
    ].join(' '),
  ).includes(normalize(query.trim()))
const type = (item) => (item.prompt ? 'Tự luận' : 'Câu ngắn')
const count = (items, field) => items.filter((i) => field.includes(i.id)).length

function App() {
  const [data, setData] = useState(read)
  const [failed, setFailed] = useState(false)
  const [page, setPage] = useState(current)
  const [filters, setFilters] = useState({})
  const [open, setOpen] = useState([])
  const update = (values) => setData((prev) => ({ ...prev, ...values }))
  const toggle = (field, id) =>
    update({
      [field]: data[field].includes(id)
        ? data[field].filter((i) => i !== id)
        : [...data[field], id],
    })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch {
      setFailed(true)
    }
    document.documentElement.classList.toggle('dark', data.dark)
  }, [data])
  useEffect(() => {
    function change() {
      setPage(current())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const [route, segment] = page.split('/')
  const isSectionLink = /^e\d+\/\d+$/.test(page)
  const itemKey = isSectionLink ? route : page
  const item = Object.hasOwn(byId, itemKey) ? byId[itemKey] : null
  const active = item ? (item.prompt ? 'essay' : 'short') : page === 'history' ? 'exam' : route
  const activeNav = studyRoutes.has(active) ? 'study' : active
  const locked = !!data.exam
  const filter = filters[page] || { q: '', chapter: '', scope: '' }
  const changeFilter = (values) => setFilters({ ...filters, [page]: { ...filter, ...values } })
  return (
    <Study.Provider value={{ data, update, toggle, filter, changeFilter, open, setOpen }}>
      <header>
        <div className="wrap head">
          <a className="brand" href={locked ? '#exam' : '#home'}>
            <svg width="42" height="40" viewBox="0 0 44 40" fill="currentColor" aria-hidden="true">
              <path d="M21 34C16 30 9 29 2 29V8l3 1v17c7 1 12 3 16 8M23 34c5-4 12-5 19-5V8l-3 1v17c-7 1-12 3-16 8" />
              <path d="M7.5 4.5Q16 6 21 12v19q-6-6-13.5-7zm29 0Q28 6 23 12v19q6-6 13.5-7z" />
              <path fill="#c67945" d="m22 0 1.5 3.6L27 5l-3.5 1.4L22 10l-1.5-3.6L17 5l3.5-1.4z" />
            </svg>
            Ôn Triết
          </a>
          {!locked && (
            <nav aria-label="Điều hướng chính">
              {nav.map(([id, label, Icon]) => (
                <a
                  key={id}
                  href={'#' + id}
                  className={activeNav === id ? 'active' : ''}
                  aria-current={activeNav === id ? (page === id ? 'page' : 'location') : undefined}
                >
                  <Icon />
                  {label}
                </a>
              ))}
            </nav>
          )}
          <div className="utilities">
            {!locked && (
              <a
                className={'icon saved ' + (active === 'saved' ? 'selected' : '')}
                href="#saved"
                title="Câu hỏi đã lưu"
                aria-label="Câu hỏi đã lưu"
                aria-current={active === 'saved' ? 'page' : undefined}
              >
                <Bookmark />
              </a>
            )}
            <button
              className="icon"
              title={data.dark ? 'Giao diện sáng' : 'Giao diện tối'}
              onClick={() => update({ dark: !data.dark })}
            >
              {data.dark ? <Sun /> : <Moon />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        {failed && (
          <p role="alert">
            Trình duyệt không lưu được dữ liệu. Hãy sao chép bài viết trước khi đóng trang.
          </p>
        )}
        {locked || active === 'exam' ? (
          <Exam data={data} update={update} historyOnly={page === 'history' && !locked} />
        ) : active === 'study' ? (
          <StudyHub />
        ) : active === 'cards' ? (
          <Cards key={page} data={data} update={update} target={segment} />
        ) : active === 'keywords' ? (
          <KeywordStudy
            key={page}
            target={segment}
            startInRecall={page.endsWith('/recall')}
            reviews={data.keywordReviews}
            onReview={(id, entry) =>
              setData((current) => ({
                ...current,
                keywordReviews: { ...current.keywordReviews, [id]: entry },
              }))
            }
          />
        ) : active === 'games' ? (
          <Games key={page} target={segment} />
        ) : page === 'slides' ? (
          <Slides />
        ) : item ? (
          <Practice
            key={page}
            item={item}
            wordSection={isSectionLink ? Number(segment) : undefined}
          />
        ) : ['short', 'essay', 'saved'].includes(page) ? (
          <Catalog key={page} page={page} />
        ) : (
          <Home />
        )}
      </main>
    </Study.Provider>
  )
}

function StudyHub() {
  const { data } = useContext(Study)
  const last = byId[data.last]
  return (
    <section className="narrow studyHub">
      <div className="studyHubHeading">
        <h2>Ôn tập</h2>
        {last && (
          <a className="textlink" href={'#' + last.id}>
            Tiếp tục bài gần nhất <ArrowRight />
          </a>
        )}
      </div>
      <div className="studyGroups">
        {studyGroups.map(({ title, links }) => (
          <section className="panel studyGroup" key={title}>
            <h3>{title}</h3>
            {links.map(([id, label, Icon, description]) => (
              <a className="studyEntry" key={id} href={'#' + id}>
                <span className="studyEntryIcon">
                  <Icon aria-hidden="true" />
                </span>
                <span>
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                <ChevronRight className="studyEntryArrow" aria-hidden="true" />
              </a>
            ))}
          </section>
        ))}
      </div>
    </section>
  )
}

function Find({ placeholder }) {
  const { filter, changeFilter } = useContext(Study)
  return (
    <label className="search">
      <Search />
      <input
        aria-label={placeholder}
        placeholder={placeholder}
        value={filter.q}
        onChange={(e) => changeFilter({ q: e.target.value })}
      />
      {filter.q && (
        <button className="icon" title="Xóa tìm kiếm" onClick={() => changeFilter({ q: '' })}>
          <X />
        </button>
      )}
    </label>
  )
}

function Home() {
  const { data, filter, open, setOpen } = useContext(Study)
  const [collapsed, setCollapsed] = useState([])
  useEffect(() => setCollapsed([]), [filter.q])
  const next = byId[data.last] && !data.done.includes(data.last) ? data.last : 'study'
  const filtered = essays.filter(
    (t) => matches(t, filter.q) || questions.some((q) => q.topic === t.n && matches(q, filter.q)),
  )
  const extras = filter.q.trim() ? questions.filter((q) => !q.topic && matches(q, filter.q)) : []
  return (
    <>
      <section className="hero">
        <div className="heroArt" role="img" aria-label="Minh họa C. Mác và V.I. Lênin" />
        <div className="intro">
          <div className="overline">
            <i />
            Ôn thi cuối kỳ <span>·</span> 2026
          </div>
          <h1>Triết học Mác – Lênin</h1>
          <div className="specs">
            <span>
              <Clock3 />
              90 phút
            </span>
            <b />
            <span>
              <ListChecks />
              10 câu ngắn
            </span>
            <b />
            <span>
              <PenLine />1 câu tự luận
            </span>
          </div>
          <div className="actions">
            <a className="btn primary" href={'#' + next}>
              {next === 'study' ? 'Bắt đầu ôn tập' : 'Tiếp tục ôn tập'}
              <ArrowRight />
            </a>
            <a className="btn" href="#exam">
              <ClipboardList />
              Thi thử
            </a>
          </div>
        </div>
      </section>
      <div className="dashboard">
        <section>
          <div className="row heading">
            <h2>Nội dung ôn tập</h2>
            <Find placeholder="Tìm chủ đề..." />
          </div>
          <p className="outlineJump muted">
            <a className="textlink" href="#essay">
              Xem đầy đủ 15 mục theo ảnh đề cương <ArrowRight />
            </a>
          </p>
          <div className="stack">
            {chapters.map((name, i) => {
              const c = i + 1,
                topics = filtered.filter((t) => t.chapter === c)
              if (!topics.length) return null
              const expanded = filter.q ? !collapsed.includes(c) : open.includes(c)
              const shortCount = questions.filter((q) =>
                filter.q ? topics.some((t) => t.n === q.topic) : q.chapter === c,
              ).length
              return (
                <section className={'panel chapter c' + c} key={c}>
                  <button
                    className="chapterBtn"
                    aria-expanded={expanded}
                    onClick={() => {
                      if (filter.q)
                        return setCollapsed(
                          expanded ? [...collapsed, c] : collapsed.filter((n) => n !== c),
                        )
                      setOpen(expanded ? open.filter((n) => n !== c) : [...open, c])
                    }}
                  >
                    <span className="art">
                      <span />
                    </span>
                    <span className="chapterInfo">
                      <span className="tag">Chương {pad(c)}</span>
                      <strong>{name}</strong>
                      <span className="meta">
                        <BookOpen />
                        {topics.length} chủ đề
                        <i />
                        <ListChecks />
                        {shortCount} câu ngắn
                      </span>
                    </span>
                    <ChevronDown className="chev" />
                  </button>
                  {expanded && (
                    <div className="topicList">
                      {topics.map((t) => (
                        <ItemRow key={t.id} item={t} />
                      ))}
                    </div>
                  )}
                </section>
              )
            })}
            {extras.length > 0 && (
              <div className="panel listing">
                {extras.map((q) => (
                  <ItemRow key={q.id} item={q} showType />
                ))}
              </div>
            )}
            {!filtered.length && !extras.length && <Empty />}
          </div>
        </section>
        <aside className="stack">
          <Progress />
          <section className="panel side">
            <h3>
              <LibraryBig />
              Tài liệu học tập
            </h3>
            <a className="source" href="./slide.pdf" target="_blank" rel="noreferrer">
              <span>
                <FileText />
              </span>
              <div>
                Slide bài giảng<small>PDF · 357 trang</small>
              </div>
              <ArrowUpRight />
            </a>
            <a className="source" href="./de-cuong.docx" download="Đề cương Triết học 2026.docx">
              <span>
                <FileText />
              </span>
              <div>
                Đề cương ôn tập 2026<small>DOCX · 3 chương</small>
              </div>
              <FileDown />
            </a>
            <a href="#slides" className="row history">
              <span>
                <Search />
                Tra cứu trong 357 slide
              </span>
              <ChevronRight />
            </a>
            <small className="caution">
              Slide 1 lưu ý một số định nghĩa khác giáo trình mới. Khi cần, hãy đối chiếu với giáo
              trình của học phần.
            </small>
          </section>
        </aside>
      </div>
      <CatFooter />
    </>
  )
}

function Progress() {
  const { data } = useContext(Study)
  const pct = Math.round((data.done.length * 100) / bank.length)
  const due = dueCount(data)
  return (
    <section className="panel side progress">
      <h3>
        <ChartNoAxesColumn />
        Tiến độ ôn tập
      </h3>
      <div className="stats">
        <div className="ring" style={{ '--progress': pct + '%' }}>
          <strong>{pct}%</strong>
        </div>
        <div className="numbers">
          {[
            [questions, 'Câu ngắn'],
            [essays, 'Tự luận'],
          ].map(([arr, label]) => (
            <div key={label}>
              <i />
              {label}
              <b>
                {count(arr, data.done)}
                <span>/{arr.length}</span>
              </b>
            </div>
          ))}
        </div>
      </div>
      <a href={due ? '#cards/due' : '#cards'} className="row history studyNow">
        <span>
          <Layers />
          {due ? 'Ôn thẻ đến hạn' : 'Học bằng thẻ nhớ'}
        </span>
        <span>
          {due || flashcards.length} thẻ
          <ChevronRight />
        </span>
      </a>
      <a href="#history" className="row history">
        <span>
          <History />
          Lịch sử thi thử
        </span>
        <span>
          {data.history.length} lần
          <ChevronRight />
        </span>
      </a>
    </section>
  )
}

function Save({ id }) {
  const { data, toggle } = useContext(Study)
  const saved = data.saved.includes(id)
  return (
    <button
      className={'icon ' + (saved ? 'selected' : '')}
      aria-pressed={saved}
      title={saved ? 'Bỏ lưu' : 'Lưu câu hỏi'}
      onClick={() => toggle('saved', id)}
    >
      <Bookmark fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}

function ItemRow({ item, showType = false }) {
  const { data } = useContext(Study)
  return (
    <div className="itemRow">
      <a href={'#' + item.id}>
        {data.done.includes(item.id) ? (
          <CheckCircle2 />
        ) : (
          <span className="num">{pad(item.number || item.n)}</span>
        )}
        <div>
          {showType && (
            <small>
              {type(item)} · Chương {item.chapter}
              {!item.topic && !item.prompt ? ' · Mở rộng' : ''}
            </small>
          )}
          {item.title}
        </div>
      </a>
      <Save id={item.id} />
    </div>
  )
}
function Empty() {
  return <div className="panel empty">Không tìm thấy kết quả phù hợp.</div>
}

function Catalog({ page }) {
  const { data, filter, changeFilter } = useContext(Study)
  const saved = page === 'saved',
    short = page === 'short'
  const pool = saved ? data.saved.map((id) => byId[id]) : short ? questions : essays
  const result = pool.filter(
    (item) =>
      matches(item, filter.q) &&
      (!filter.chapter || item.chapter === +filter.chapter) &&
      (!filter.scope ||
        (filter.scope === 'extra'
          ? !item.topic
          : filter.scope === 'core'
            ? !!item.topic
            : filter.scope === 'done'
              ? data.done.includes(item.id)
              : !data.done.includes(item.id))),
  )
  return (
    <section className="narrow">
      <div className="row">
        <h2>{saved ? 'Câu hỏi đã lưu' : short ? 'Câu hỏi ngắn' : 'Đề cương tự luận'}</h2>
        <span className="muted">
          {result.length} {saved || short ? 'câu' : 'mục'}
        </span>
      </div>
      <p className="muted">
        {saved
          ? 'Chọn biểu tượng đánh dấu để lưu hoặc bỏ lưu câu hỏi.'
          : short
            ? 'Đủ 60 câu theo số thứ tự trong Word. Thi thử lấy câu 1–50 theo phạm vi ảnh đề cương.'
            : 'Danh mục ghi theo ảnh đề cương cuối kỳ, gồm 1 mục ở Chương 1, 10 mục ở Chương 2 và 4 mục ở Chương 3. Mỗi mục mở bài tương ứng trong Word.'}
      </p>
      {(short || (saved && pool.some((q) => q.n && q.answer))) && (
        <a className="textlink" href={saved ? '#cards/saved' : '#cards/word'}>
          <Layers />
          Học bằng thẻ nhớ
          <ArrowRight />
        </a>
      )}
      <div className="filters">
        <Find placeholder="Tìm câu hỏi..." />
        <select
          aria-label="Chương"
          value={filter.chapter}
          onChange={(e) => changeFilter({ chapter: e.target.value })}
        >
          <option value="">Tất cả chương</option>
          {chapters.map((c, i) => (
            <option key={c} value={i + 1}>
              Chương {i + 1}
            </option>
          ))}
        </select>
        <select
          aria-label="Bộ lọc"
          value={filter.scope}
          onChange={(e) => changeFilter({ scope: e.target.value })}
        >
          <option value="">Tất cả câu</option>
          <option value="todo">Chưa thuộc</option>
          <option value="done">Đã thuộc</option>
          {short && (
            <>
              <option value="core">Trọng tâm</option>
              <option value="extra">Mở rộng</option>
            </>
          )}
        </select>
      </div>
      {page === 'essay' && result.length ? (
        <div className="stack syllabus">
          {chapters.map((title, index) => {
            const topics = result.filter((item) => item.chapter === index + 1)
            return (
              topics.length > 0 && (
                <section className="panel listing" key={title}>
                  <h3>
                    Chương {index + 1}. {title}
                  </h3>
                  {topics.map((item) => (
                    <ItemRow key={item.id} item={item} />
                  ))}
                </section>
              )
            )
          })}
        </div>
      ) : result.length ? (
        <div className="panel listing">
          {result.map((item) => (
            <ItemRow key={item.id} item={item} showType />
          ))}
        </div>
      ) : saved && !pool.length ? (
        <div className="panel empty">
          Bạn chưa lưu câu hỏi nào.{' '}
          <a className="textlink" href="#essay">
            Xem đề tự luận
          </a>
        </div>
      ) : (
        <Empty />
      )}
    </section>
  )
}

function Practice({ item, wordSection }) {
  const { data, update, toggle } = useContext(Study)
  const [tab, setTab] = useState(2)
  const [reveal, setReveal] = useState(false)
  const { id, n, chapter, prompt, topic } = item
  const done = data.done.includes(id)
  const pool = prompt ? essays : questions
  const related = prompt ? questions.filter((q) => q.topic === n) : topic ? [essays[topic - 1]] : []
  useEffect(() => {
    update({ last: id })
  }, [id])
  const writing = (
    <Writing
      value={data.drafts[id]}
      onChange={(v) =>
        update({ drafts: { ...data.drafts, [id]: v }, graded: { ...data.graded, [id]: false } })
      }
      essay={!!prompt}
    />
  )
  return (
    <section className="narrow">
      <div className="row back">
        <a href={prompt ? '#essay' : '#short'}>
          <ArrowLeft />
          {prompt ? 'Danh sách tự luận' : 'Câu hỏi ngắn'}
        </a>
        <span>
          {prompt ? 'Chủ đề ' : 'Câu '}
          {n} / {pool.length}
        </span>
      </div>
      <article className="panel paper">
        <div className="row">
          <span className="tag">
            Chương {chapter} · {type(item)} {pad(item.number || n)}
            {!prompt && !topic ? ' · Mở rộng' : ''}
          </span>
          <Save id={id} />
        </div>
        <h2>{item.title}</h2>
        {prompt ? (
          <>
            <a className="textlink topicKeywordLink" href={'#keywords/' + n}>
              <Lightbulb /> Từ khóa & mẹo nhớ <ArrowRight />
            </a>
            <div className="tabs">
              {[
                [List, 'Dàn ý'],
                [Brain, 'Tự kiểm tra'],
                [ScrollText, 'Đề cương Word'],
                [NotebookPen, 'Luyện viết'],
              ].map(([Icon, label], i) => (
                <button
                  key={i}
                  aria-pressed={tab === i}
                  className={tab === i ? 'active' : ''}
                  onClick={() => setTab(i)}
                >
                  <Icon />
                  {label}
                </button>
              ))}
            </div>
            <div hidden={tab !== 0}>
              <Outline item={item} />
            </div>
            <div hidden={tab !== 1}>
              <Recall
                item={item}
                checked={data.recall[id] || []}
                setChecked={(values) => update({ recall: { ...data.recall, [id]: values } })}
              />
            </div>
            <div hidden={tab !== 2}>
              <Reading item={item} sectionNumber={wordSection} />
            </div>
            {tab === 3 && (
              <>
                <div className="example practicePrompt">
                  <strong>Đề luyện theo chủ đề</strong>
                  {prompt}
                </div>
                {writing}
                <EssayFeedback
                  item={item}
                  answer={data.drafts[id]}
                  graded={data.graded[id]}
                  onGrade={() => update({ graded: { ...data.graded, [id]: true } })}
                />
                <details>
                  <summary>Đối chiếu dàn ý</summary>
                  <Outline item={item} />
                </details>
              </>
            )}
          </>
        ) : (
          <>
            {writing}
            <button className="btn" onClick={() => setReveal(!reveal)}>
              {reveal ? <EyeOff /> : <Eye />}
              {reveal ? 'Ẩn đáp án' : 'Xem đáp án'}
            </button>
            {reveal && <SourceAnswer item={item} />}
          </>
        )}
        <div className="row foot">
          <button
            className={'btn ' + (done ? '' : 'primary')}
            onClick={() => toggle('done', id)}
            aria-pressed={done}
          >
            <Check />
            {done ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
          </button>
          <div className="actions">
            {n > 1 && (
              <a className="btn" aria-label="Câu trước" href={'#' + pool[n - 2].id}>
                <ChevronLeft />
              </a>
            )}
            {n < pool.length ? (
              <a className="btn" href={'#' + pool[n].id}>
                Câu sau
                <ChevronRight />
              </a>
            ) : (
              <a className="btn" href="#home">
                Tổng quan
              </a>
            )}
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <>
          <div className="row related relatedLinks">
            <h3>{prompt ? 'Câu hỏi ngắn liên quan' : 'Tự luận liên quan'}</h3>
            <a className="textlink" href={'#cards/' + (prompt ? n : topic)}>
              <Layers />
              Ôn thẻ chủ đề
            </a>
          </div>
          <div className="panel listing">
            {related.map((q) => (
              <ItemRow key={q.id} item={q} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
createRoot(document.getElementById('root')).render(<App />)
