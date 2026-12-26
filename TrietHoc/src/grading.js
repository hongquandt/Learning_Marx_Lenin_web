// One unit is 0.25 points. Each row corresponds to an outline heading.
// Each check requires all its phrase groups in a short passage. A pipe separates alternatives.
const rubrics = {
  e1: [
    [4, 'hệ thống+tri thức|quan điểm|lý luận+chung nhất', 'thế giới+con người+vị trí|vai trò'],
    [6, 'nhận thức+khái quát|trừu tượng', 'xã hội+phân công|phân chia|phân hóa+lao động|giai cấp'],
    [
      5,
      'tư duy|ý thức+tồn tại|vật chất+quan hệ|bản thể luận|có trước',
      'duy vật+vật chất có trước|vật chất quyết định',
      'duy tâm+tinh thần có trước|ý thức có trước|tinh thần quyết định|ý thức quyết định',
    ],
    [
      5,
      'khả tri|nhận thức luận+khả năng nhận thức|có thể nhận thức|nhận thức được',
      'bất khả tri|không thể biết+phủ nhận|giới hạn|không thể nhận thức|không thể biết',
    ],
  ],
  e2: [
    [
      2,
      'vật lý|khoa học tự nhiên|nguyên tử+xix|thế kỷ 19|phát hiện|phát minh|khủng hoảng|bất biến',
    ],
    [
      6,
      'vật chất+phạm trù triết học+thực tại khách quan',
      'cảm giác+đem lại|mang lại|được đưa đến+chép lại|chụp lại|phản ánh',
      'cảm giác+không lệ thuộc|độc lập với|không phụ thuộc',
    ],
    [
      4,
      'tồn tại khách quan|độc lập với ý thức|bên ngoài ý thức|không lệ thuộc vào ý thức|không phụ thuộc vào ý thức|tính khách quan+vật chất|thực tại|vật thể',
      'giác quan+vật chất|thế giới+tác động|gây ra|đem lại',
    ],
    [
      4,
      'vật chất có trước|vật chất quyết định|vật chất là cái có trước+ý thức|cảm giác',
      'có thể nhận thức|khả năng nhận thức|có thể nhận biết|nhận thức được+thế giới|hiện thực|vật chất|con người',
    ],
    [
      4,
      'bác bỏ|chống|khắc phục|phê phán+duy tâm|bất khả tri|không thể biết|siêu hình',
      'xuất phát từ|tôn trọng|mở đường|nền tảng|cơ sở khoa học|khích lệ+khách quan|khoa học|thực tế',
    ],
  ],
  e3: [
    [
      4,
      'bộ óc|bộ não|não người+thế giới khách quan|hiện thực khách quan|tác động+phản ánh|tự nhiên|ý thức',
    ],
    [5, 'lao động+ngôn ngữ', 'ngôn ngữ|lao động+giao tiếp|tư duy|truyền đạt|tín hiệu|khái quát'],
    [
      6,
      'hình ảnh chủ quan+thế giới khách quan|hiện thực khách quan',
      'phản ánh+sáng tạo|năng động|tích cực',
      'ý thức+bản chất xã hội|tính xã hội',
    ],
    [5, 'tri thức+tình cảm|niềm tin+ý chí|lý trí', 'tự ý thức+tiềm thức+vô thức'],
  ],
  e4: [
    [
      6,
      'vật chất có trước|vật chất quyết định+ý thức',
      'vật chất+nguồn gốc+nội dung|bản chất|phát triển',
    ],
    [
      5,
      'ý thức+độc lập tương đối',
      'ý thức+hoạt động thực tiễn|thông qua thực tiễn|qua thực tiễn+tác động|chỉ đạo|định hướng',
    ],
    [
      3,
      'phản ánh đúng|đúng đắn|tích cực+thúc đẩy|tạo điều kiện',
      'sai|sai lạc|tiêu cực+cản trở|kìm hãm|hạn chế',
    ],
    [
      4,
      'tôn trọng|xuất phát từ+khách quan|thực tế',
      'phát huy+chủ động|chủ quan|năng động|sáng tạo',
    ],
    [
      2,
      'học tập|ôn tập|sinh viên|học sinh|thi thử+thời gian|điều kiện|năng lực|thực tế|kế hoạch+ôn|học|luyện|thực hiện',
    ],
  ],
  e5: [
    [4, 'liên hệ+quy định|ràng buộc+tác động|ảnh hưởng|chuyển hóa'],
    [
      4,
      'sự vật|hiện tượng+đều|mọi|tất cả|không có+liên hệ|tác động',
      'thống nhất vật chất|thống nhất ở tính vật chất+thế giới',
    ],
    [
      5,
      'khách quan+phổ biến+đa dạng|phong phú',
      'bên trong|chủ yếu|trực tiếp|bản chất+bên ngoài|thứ yếu|gián tiếp|không bản chất',
    ],
    [
      7,
      'toàn diện|nhiều mặt+trọng tâm|chủ yếu|cơ bản|bản chất|quan trọng',
      'lịch sử cụ thể|không gian+điều kiện|hoàn cảnh|thời gian',
      'tránh|chống|khắc phục+phiến diện|chiết trung|ngụy biện',
    ],
  ],
  e6: [
    [
      4,
      'vận động|phát triển+đi lên|thấp đến cao|thấp lên cao|đơn giản đến phức tạp|hoàn thiện hơn',
    ],
    [
      4,
      'mâu thuẫn+nội tại|bên trong|bản thân',
      'quanh co|xoáy ốc|bước lùi|thụt lùi+kế thừa|phát triển|cái mới|đi lên',
    ],
    [
      4,
      'khách quan+phổ biến',
      'đa dạng|phong phú+phát triển|phổ biến',
      'kế thừa+chọn lọc|cái cũ|phát triển|tính kế thừa',
    ],
    [
      5,
      'vận động|quá trình+giai đoạn|xu hướng|khuynh hướng',
      'ủng hộ|phát hiện|tránh|khắc phục|chống+cái mới|tiến bộ|bảo thủ|trì trệ',
    ],
    [
      3,
      'học tập|học sinh|sinh viên|tập viết|học bài+giai đoạn|từng bước|qua thời gian|kỹ năng|tiến bộ|cải thiện|nhiều bài',
    ],
  ],
  e7: [
    [
      6,
      'cái riêng+sự vật|hiện tượng|quá trình+cụ thể|nhất định',
      'cái chung+lặp lại|nhiều cái riêng|phổ biến',
      'đơn nhất+chỉ có|chỉ tồn tại|duy nhất|không lặp lại',
    ],
    [
      5,
      'cái chung+tồn tại|biểu hiện+thông qua cái riêng|trong cái riêng',
      'cái riêng+liên hệ|quan hệ+với cái chung|đưa đến cái chung',
    ],
    [4, 'cái riêng+phong phú|toàn bộ', 'cái chung+sâu sắc|bản chất'],
    [
      5,
      'cái chung+đơn nhất+chuyển hóa|biến thành',
      'cái riêng+vận dụng|áp dụng|cụ thể hóa|tìm ra|điều kiện+cái chung',
    ],
  ],
  e8: [
    [
      6,
      'nguyên nhân+tác động+kết quả|biến đổi',
      'điều kiện+tác dụng|thuận lợi|cản trở|thúc đẩy',
      'nguyên cớ+không sinh ra|không tự sinh ra|bề ngoài|không sản sinh',
    ],
    [4, 'khách quan+phổ biến+tất yếu', 'thời gian|có trước+chưa đủ|không phải|sinh ra|sản sinh'],
    [
      6,
      'nhiều nguyên nhân|nhiều kết quả+nguyên nhân|kết quả',
      'kết quả+tác động trở lại|tác động ngược|phản hồi+nguyên nhân',
      'kết quả+nguyên nhân+quan hệ khác|tiếp theo|chuyển hóa|thay đổi vị trí',
    ],
    [
      4,
      'nguyên nhân+chủ yếu|cơ bản|quan trọng+phân tích|xác định|phân biệt|tìm',
      'tác động+điều kiện|tận dụng|tích cực|phát huy|hạn chế',
    ],
  ],
  e9: [
    [4, 'chất+thuộc tính+thống nhất|quy định', 'lượng+quy mô|số lượng+trình độ|nhịp độ|tốc độ'],
    [4, 'độ+giới hạn+giữ|chưa|ổn định|không thay đổi', 'điểm nút+ngưỡng|giới hạn+lượng+chất'],
    [4, 'lượng+điểm nút|tích lũy+bước nhảy+chất'],
    [3, 'chất mới+quy định|tác động trở lại|làm thay đổi+lượng|quy mô|nhịp độ'],
    [
      3,
      'tích lũy+kiên trì|nóng vội|từng bước|đốt cháy',
      'bước nhảy+bảo thủ|trì trệ|chần chừ|đủ điều kiện|chín muồi',
    ],
    [
      2,
      'nước+đun|nhiệt độ|nhiệt+hơi|sôi|đông đặc;tích lũy|học tập+kiến thức|kỹ năng+trình độ|năng lực|thay đổi về chất;ví dụ|chẳng hạn|minh họa+điểm nút|bước nhảy|lượng+chất',
    ],
  ],
  e10: [
    [5, 'mặt đối lập+trái ngược|ngược chiều|đối lập nhau', 'mâu thuẫn+thống nhất+đấu tranh'],
    [
      5,
      'thống nhất+nương tựa|tiền đề|ràng buộc|phụ thuộc',
      'thống nhất+tương đối|tạm thời',
      'đấu tranh+phủ định|bài trừ|loại trừ',
      'đấu tranh+tuyệt đối',
    ],
    [
      6,
      'mâu thuẫn+đấu tranh+phát triển|nguồn gốc|động lực',
      'giải quyết+chuyển hóa|biến đổi|mâu thuẫn mới|sự vật mới',
    ],
    [
      4,
      'mâu thuẫn+khách quan|thừa nhận',
      'mâu thuẫn+chủ yếu|phân loại|phân biệt+giải quyết|phù hợp|giai đoạn',
    ],
  ],
  e11: [
    [
      4,
      'thực tiễn+hoạt động vật chất+Lịch sử xã hội',
      'mục đích|tự giác+cải biến|cải tạo+tự nhiên|xã hội',
    ],
    [
      4,
      'sản xuất vật chất+chính trị xã hội',
      'thực nghiệm khoa học+thực tiễn|hình thức|chính trị xã hội',
      'sản xuất vật chất+cơ bản nhất|quan trọng nhất|quyết định|cơ bản quan trọng',
    ],
    [
      8,
      'thực tiễn+cơ sở+nhận thức|dữ liệu|tư liệu',
      'động lực+nhận thức|nhu cầu',
      'mục đích+nhận thức|tri thức',
      'tiêu chuẩn+chân lý|kiểm nghiệm|kiểm tra',
    ],
    [
      4,
      'lý luận+thực tiễn+thống nhất|liên hệ|gắn liền|kết hợp',
      'giáo điều|kinh nghiệm chủ nghĩa+khắc phục|tránh|chống',
    ],
  ],
  e12: [
    [
      4,
      'lực lượng sản xuất+người lao động+tư liệu sản xuất',
      'người lao động|công cụ lao động+quyết định|trình độ|quan trọng nhất',
    ],
    [
      4,
      'quan hệ sản xuất+người với người|giữa người|giữa con người|kinh tế',
      'sở hữu+quản lý|tổ chức',
      'phân phối+quản lý|tổ chức',
    ],
    [
      5,
      'lực lượng sản xuất quyết định|lực lượng sản xuất giữ vai trò quyết định+quan hệ sản xuất',
      'lực lượng sản xuất+phát triển+quan hệ sản xuất+lạc hậu|lực cản|thay đổi|mâu thuẫn|kìm hãm',
    ],
    [
      4,
      'quan hệ sản xuất+thúc đẩy+phù hợp',
      'quan hệ sản xuất+kìm hãm|cản trở+không phù hợp|khi phù hợp|độc lập tương đối',
    ],
    [
      3,
      'đổi mới|tự động|công nghệ|cơ giới hóa|khoán+việt nam|xưởng|doanh nghiệp|nhà máy|hợp tác xã+quản lý|sở hữu|trả công|kinh tế|tổ chức|phân phối',
    ],
  ],
  e13: [
    [4, 'hình thái kinh tế xã hội+quan hệ sản xuất+lực lượng sản xuất+kiến trúc thượng tầng'],
    [
      5,
      'lực lượng sản xuất+nguồn gốc|quyết định|phát triển+quan hệ sản xuất',
      'cơ sở hạ tầng|cơ sở kinh tế+kiến trúc thượng tầng+biến đổi|thay đổi|quyết định|tác động',
    ],
    [
      4,
      'quy luật+khách quan+phát triển|xã hội|lịch sử',
      'con người+hoạt động|thực tiễn+lịch sử|xã hội',
    ],
    [
      4,
      'mỗi dân tộc|từng dân tộc|quốc gia+khác nhau|đa dạng|không hoàn toàn giống|bỏ qua',
      'điều kiện+bỏ qua+hình thái',
    ],
    [
      3,
      'việt nam+lực lượng sản xuất|quá độ|đổi mới|công nghiệp hóa+quan hệ sản xuất|xã hội chủ nghĩa|kinh tế thị trường|khoa học',
    ],
  ],
  e14: [
    [
      4,
      'tư hữu+phân hóa|phân chia|giai cấp|sản xuất',
      'mâu thuẫn giai cấp+không thể điều hòa|không điều hòa|đối kháng',
    ],
    [4, 'nhà nước+chính trị|quyền lực|công cụ+giai cấp thống trị|giai cấp cầm quyền'],
    [4, 'lãnh thổ+quyền lực công|quyền lực công cộng', 'thuế+quản lý|công cộng|nhà nước|chủ quyền'],
    [4, 'chức năng+thống trị+xã hội', 'đối nội+đối ngoại'],
    [4, 'kiểu nhà nước+giai cấp+kinh tế', 'hình thức nhà nước|hình thức+tổ chức+quyền lực'],
  ],
  e15: [
    [
      5,
      'con người+sinh học|sinh vật+xã hội+thống nhất|gắn bó',
      'sinh học|sinh vật+tiền đề|nền tảng+tự nhiên|xã hội',
    ],
    [
      4,
      'con người+sản phẩm+chủ thể+lịch sử',
      'lao động|thực tiễn+con người|chủ thể+biến đổi|cải biến|sáng tạo|lịch sử|giao tiếp',
    ],
    [
      7,
      'bản chất con người+tổng hòa+quan hệ xã hội',
      'quan hệ+kinh tế|chính trị|gia đình|điều kiện lịch sử|hoàn cảnh lịch sử+lịch sử|xã hội|văn hóa',
    ],
    [
      4,
      'con người+hoàn cảnh|điều kiện|lịch sử+cụ thể|xác định',
      'đời sống|phát triển|chăm lo+vật chất|toàn diện+tinh thần|cá nhân|con người',
    ],
  ],
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\bllsx\b/g, 'luc luong san xuat')
    .replace(/\bqhsx\b/g, 'quan he san xuat')
    .replace(/\bcsht\b/g, 'co so ha tang')
    .replace(/\bkttt\b/g, 'kien truc thuong tang')
}

function matches(text, rule) {
  return rule
    .split(';')
    .some((variant) =>
      variant
        .split('+')
        .every((group) =>
          group.split('|').some((phrase) => text.includes(' ' + normalize(phrase) + ' ')),
        ),
    )
}

// Each check scores at most once, even if its phrases occur in several overlapping windows.
export function gradeEssay(item, answer) {
  const question = normalize(item.prompt)
  const clean = normalize(answer).replaceAll(question, ' ').trim()
  const words = clean.split(/ +/)
  const passages = []
  for (let i = 0; i < words.length; i += 12) {
    passages.push(' ' + words.slice(i, i + 60).join(' ') + ' ')
  }
  const rows = rubrics[item.id].map(([units, ...checks], i) => {
    const hits = checks.filter((rule) => passages.some((passage) => matches(passage, rule))).length
    const points = Math.round((units * hits) / checks.length) / 4
    return {
      title: item.lesson.titles[i] || 'Ví dụ và liên hệ',
      guide: item.outline[i] || item.example,
      points,
      max: units / 4,
    }
  })
  return { rows, score: rows.reduce((total, row) => total + row.points, 0) }
}
