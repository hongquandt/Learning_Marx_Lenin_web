import { useRef } from 'react'
import { ClipboardCheck, CheckCircle2, CircleDashed, CircleDot, PencilLine } from 'lucide-react'
import { gradeEssay } from './grading'

const points = (n) => n.toLocaleString('vi-VN', { maximumFractionDigits: 2 })

export function EssayFeedback({ item, answer = '', graded, onGrade }) {
  const area = useRef(null)
  const result = graded && answer.trim() ? gradeEssay(item, answer) : null
  const missing = result?.rows.filter((r) => r.points < r.max)
  function submit() {
    onGrade()
    requestAnimationFrame(() => area.current?.scrollIntoView({ block: 'start' }))
  }
  function revise() {
    const editor = area.current.closest('article').querySelector('textarea')
    editor.focus({ preventScroll: true })
    editor.scrollIntoView({ block: 'center' })
  }
  return (
    <section ref={area} className="grading">
      {!result ? (
        <div className="gradeAction">
          <button className="btn primary" disabled={!answer.trim()} onClick={submit}>
            <ClipboardCheck />
            Chấm bài
          </button>
          <small>
            {answer.trim()
              ? 'Chấm theo các ý chính của đề, thang 5 điểm.'
              : 'Viết bài để nhận điểm và gợi ý bổ sung.'}
          </small>
        </div>
      ) : (
        <>
          <div className="gradeSummary" role="status">
            <div>
              <span className="tag">Điểm tham khảo</span>
              <div className="gradePoints">
                {points(result.score)} <span>/ 5 điểm</span>
              </div>
            </div>
            <button className="btn" onClick={revise}>
              <PencilLine />
              Sửa bài
            </button>
          </div>
          <p className="gradeTip">
            {missing.length ? (
              <>
                Ưu tiên bổ sung{' '}
                <strong>
                  {[...missing]
                    .sort((a, b) => b.max - b.points - (a.max - a.points))[0]
                    .title.toLowerCase()}
                </strong>
                . Mở từng mục để đối chiếu với dàn ý.
              </>
            ) : (
              'Đã nhận diện đủ các nhóm ý. Hãy kiểm tra lại cách giải thích, ví dụ và kết luận của bạn.'
            )}
          </p>
          {result.rows.map((row) => {
            const full = row.points === row.max
            const Icon = full ? CheckCircle2 : row.points ? CircleDot : CircleDashed
            return (
              <details
                className={'criterion ' + (full ? 'complete' : 'incomplete')}
                key={row.title}
                open={!full}
              >
                <summary>
                  <Icon />
                  <span>{row.title}</span>
                  <b>
                    {points(row.points)} / {points(row.max)}
                  </b>
                </summary>
                <div>
                  <small>
                    {full
                      ? 'Ý đã nhận diện'
                      : row.points
                        ? 'Đã nhận diện một phần · Đối chiếu thêm'
                        : 'Chưa nhận diện · Gợi ý bổ sung'}
                  </small>
                  {row.guide}
                </div>
              </details>
            )
          })}
          <small className="gradeLimit">
            Điểm ước tính theo cụm từ trong bài. Cách diễn đạt khác có thể bị bỏ sót. Hãy tự kiểm
            tra tính đúng sai và mạch lập luận theo bài tham khảo.
          </small>
        </>
      )}
    </section>
  )
}
