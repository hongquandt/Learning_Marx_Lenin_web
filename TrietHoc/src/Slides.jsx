import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Search, X } from 'lucide-react'
import { chapters, essays } from './course'
import slideText from './slide-index.json'

const groups = [
  [1, 'Lưu ý của giảng viên, giáo trình và cấu trúc học phần'],
  [6, 'Mục tiêu chương 1'],
  [9, 'Hai nguồn gốc của triết học', 1],
  [17, 'Khái niệm triết học và khoa học cụ thể', 1],
  [27, 'Đối tượng của triết học qua các thời kỳ'],
  [36, 'Triết học và thế giới quan'],
  [43, 'Vấn đề cơ bản và hai mặt của nó', 1],
  [50, 'Nhất nguyên, nhị nguyên, khả tri và bất khả tri', 1],
  [60, 'Phương pháp biện chứng và siêu hình'],
  [77, 'Điều kiện ra đời của triết học Mác'],
  [88, 'Quá trình hình thành và phát triển triết học Mác – Lênin'],
  [100, 'Đối tượng, chức năng, vai trò và tổng kết chương 1'],
  [114, 'Mục tiêu chương 2, vật chất và ý thức'],
  [119, 'Quan niệm về vật chất và định nghĩa của V.I. Lênin', 2],
  [128, 'Vận động, đứng im, không gian và thời gian'],
  [136, 'Nguồn gốc và bản chất của ý thức', 3],
  [147, 'Kết cấu của ý thức', 3],
  [151, 'Quan hệ giữa vật chất và ý thức', 4],
  [156, 'Khái quát phép biện chứng duy vật'],
  [162, 'Mối liên hệ phổ biến', 5],
  [171, 'Sự phát triển', 6],
  [177, 'Khái niệm phạm trù và sáu cặp phạm trù'],
  [180, 'Cái riêng, cái chung và cái đơn nhất', 7],
  [190, 'Nguyên nhân và kết quả', 8],
  [198, 'Bản chất và hiện tượng'],
  [205, 'Tất nhiên và ngẫu nhiên'],
  [213, 'Nội dung và hình thức'],
  [220, 'Khả năng và hiện thực'],
  [225, 'Khái niệm và phân loại quy luật'],
  [235, 'Chất, lượng, độ, điểm nút và bước nhảy', 9],
  [254, 'Thống nhất và đấu tranh giữa các mặt đối lập', 10],
  [266, 'Quy luật phủ định của phủ định'],
  [277, 'Lý luận nhận thức'],
  [288, 'Thực tiễn và vai trò đối với nhận thức', 11],
  [291, 'Các giai đoạn nhận thức, chân lý và tổng kết chương 2', 11],
  [296, 'Mục tiêu chương 3 và sản xuất vật chất'],
  [302, 'Phương thức sản xuất, lực lượng sản xuất và quan hệ sản xuất', 12],
  [308, 'Cơ sở hạ tầng và kiến trúc thượng tầng'],
  [318, 'Hình thái kinh tế – xã hội', 13],
  [324, 'Quá trình lịch sử – tự nhiên', 13],
  [330, 'Giai cấp và dân tộc'],
  [332, 'Nguồn gốc, bản chất, đặc trưng và chức năng nhà nước', 14],
  [336, 'Phương pháp và thời cơ cách mạng'],
  [337, 'Tồn tại xã hội và ý thức xã hội'],
  [349, 'Con người và bản chất con người', 15],
  [356, 'Tha hóa và tổng kết chương 3'],
]
const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .replaceAll('-', ' ')
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/ +/g, ' ')
    .trim()

export default function Slides() {
  const [query, search] = useState('')
  const [chapter, choose] = useState('')
  const key = norm(query)
  const results = groups.flatMap(([from, name, topic], i) => {
    const end = (groups[i + 1]?.[0] || 358) - 1
    const c = from < 114 ? 1 : from < 296 ? 2 : 3
    if (chapter && c !== Number(chapter)) return []
    const hits = key
      ? slideText.slice(from - 1, end).flatMap((text, j) => (text.includes(key) ? [from + j] : []))
      : []
    if (key && !hits.length && !norm(name).includes(key)) return []
    return [{ from, end, name, topic, hits, c }]
  })
  return (
    <section className="narrow">
      <a href="#home" className="textlink">
        <ArrowLeft />
        Tổng quan
      </a>
      <h2 className="related">Tra cứu 357 slide</h2>
      <p className="muted">
        Chọn số trang để đọc PDF. Ô tìm kiếm tra theo tiêu đề và lớp chữ trong PDF. Chữ nằm trong
        hình có thể không được tìm thấy.
      </p>
      <div className="filters">
        <label className="search">
          <Search />
          <input
            aria-label="Tìm trong slide"
            placeholder="Ví dụ, bước nhảy"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          {query && (
            <button className="icon" title="Xóa" onClick={() => search('')}>
              <X />
            </button>
          )}
        </label>
        <select aria-label="Chương" value={chapter} onChange={(e) => choose(e.target.value)}>
          <option value="">Tất cả chương</option>
          {chapters.map((c, i) => (
            <option key={c} value={i + 1}>
              Chương {i + 1}
            </option>
          ))}
        </select>
      </div>
      <div className="panel listing">
        {!results.length && <p>Không tìm thấy mục phù hợp. Thử một từ khóa ngắn hơn.</p>}
        {results.map(({ from, end, name, topic, hits, c }) => (
          <div className="slideGroup" key={from}>
            <div>
              <strong>{name}</strong>
              <small>
                Chương {c}
                {topic && (
                  <>
                    {' '}
                    ·{' '}
                    <a className="textlink" href={'#e' + topic}>
                      Học chủ đề {c}.{essays[topic - 1].number}
                    </a>
                  </>
                )}
              </small>
              {hits.length > 0 && (
                <div className="hits">
                  {hits.map((n) => (
                    <a href={'./slide.pdf#page=' + n} target="_blank" rel="noreferrer" key={n}>
                      Tr. {n}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              className="textlink"
              href={'./slide.pdf#page=' + from}
              target="_blank"
              rel="noreferrer"
            >
              {from}
              {end !== from ? '–' + end : ''}
              <ArrowUpRight />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
