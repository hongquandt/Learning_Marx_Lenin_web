// Transcribed in order from the supplied photo of the final review outline.
export const outlineChapters = [
  {
    title: 'Khái luận về triết học và Triết học Mác – Lênin',
    topics: [
      'Khái lược về triết học (Khái niệm triết học, nguồn gốc triết học, vấn đề cơ bản của triết học)',
    ],
  },
  {
    title: 'Chủ nghĩa duy vật biện chứng',
    topics: [
      'Định nghĩa “vật chất” của V.I.Lênin, nội dung và ý nghĩa phương pháp luận.',
      'Nguồn gốc, bản chất và kết cấu của ý thức.',
      'Mối quan hệ giữa vật chất và ý thức.',
      'Nguyên lý về mối liên hệ phổ biến.',
      'Nguyên lý về sự phát triển.',
      'Cặp phạm trù cái riêng và cái chung.',
      'Cặp phạm trù nguyên nhân và kết quả.',
      'Quy luật chuyển hoá từ những sự thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại.',
      'Quy luật thống nhất và đấu tranh giữa các mặt đối lập.',
      'Thực tiễn và vai trò của thực tiễn đối với nhận thức.',
    ],
  },
  {
    title: 'Chủ nghĩa duy vật lịch sử',
    topics: [
      'Biện chứng giữa lực lượng sản xuất và quan hệ sản xuất.',
      'Sự phát triển các hình thái kinh tế - xã hội là một quá trình lịch sử - tự nhiên.',
      'Nhà nước.',
      'Con người và bản chất con người',
    ],
  },
]

export const outlineTopics = outlineChapters.flatMap(({ topics }, chapter) =>
  topics.map((title, index) => ({ chapter: chapter + 1, number: index + 1, title })),
)
