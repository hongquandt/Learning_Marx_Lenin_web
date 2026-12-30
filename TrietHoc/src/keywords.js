import { essays } from './course'
import { keywordExercises } from './keyword-exercises'

// Word section numbers refer to the supplied outline, in the same order as the essay tabs.
const groups = [
  {
    cue: 'Hai nguồn gốc · Hai câu hỏi',
    tip: 'Hỏi trước “triết học ra đời từ đâu?” để nhớ nhận thức và xã hội. Sau đó hỏi “cái nào có trước?” và “có biết được thế giới không?” để nhớ hai mặt của vấn đề cơ bản.',
    terms: [
      [
        2,
        'Nguồn gốc nhận thức',
        'Khả năng trừu tượng hóa và khái quát hóa phát triển, giúp con người xây dựng tri thức chung về thế giới.',
      ],
      [
        2,
        'Nguồn gốc xã hội',
        'Sản xuất và phân công lao động phát triển, lao động trí óc tách khỏi lao động chân tay, tạo điều kiện hình thành tư duy lý luận.',
      ],
      [
        3,
        'Mặt bản thể luận',
        'Giải quyết câu hỏi giữa vật chất và ý thức, cái nào có trước và quyết định cái nào.',
      ],
      [
        3,
        'Mặt nhận thức luận',
        'Giải quyết câu hỏi con người có khả năng nhận thức thế giới hay không.',
      ],
    ],
  },
  {
    cue: 'Tồn tại · Tác động · Phản ánh',
    tip: 'Nhẩm ba bước khi giải thích định nghĩa. Thực tại tồn tại độc lập, tác động đến giác quan và được cảm giác phản ánh. Khi đề yêu cầu phát biểu định nghĩa, đọc lại nguyên văn trong Word.',
    terms: [
      [
        2,
        'Thực tại khách quan',
        'Cái tồn tại bên ngoài và độc lập với cảm giác, ý thức của con người.',
      ],
      [
        4,
        'Được đem lại trong cảm giác',
        'Thực tại tác động trực tiếp hoặc gián tiếp lên giác quan, từ đó con người có cảm giác về nó.',
      ],
      [
        4,
        'Cảm giác phản ánh hiện thực',
        'Cảm giác ghi nhận cái tồn tại bên ngoài. Điều này là cơ sở để khẳng định con người có thể nhận thức thế giới vật chất.',
      ],
      [
        5,
        'Tôn trọng khách quan',
        'Khi nhận thức và hành động, xuất phát từ hiện thực, điều kiện và quy luật khách quan.',
      ],
    ],
  },
  {
    cue: 'Não và thế giới · Lao động và ngôn ngữ',
    tip: 'Tách hai cột khi nhẩm về nguồn gốc. Khi chuyển sang kết cấu, nhớ “tri thức là cốt lõi” và “tự ý thức, tiềm thức, vô thức” theo chiều sâu.',
    terms: [
      [
        2,
        'Nguồn gốc tự nhiên của ý thức',
        'Bộ óc người là cơ quan phản ánh. Thế giới khách quan tác động vào giác quan, cung cấp nội dung được phản ánh.',
      ],
      [
        3,
        'Nguồn gốc xã hội của ý thức',
        'Lao động và ngôn ngữ làm nảy sinh, phát triển ý thức trong đời sống xã hội.',
      ],
      [
        4,
        'Hình ảnh chủ quan của thế giới khách quan',
        'Nội dung bắt nguồn từ hiện thực, được con người phản ánh tích cực và sáng tạo qua tri thức, kinh nghiệm và điều kiện cụ thể.',
      ],
      [
        5,
        'Tri thức',
        'Toàn bộ hiểu biết của con người về thế giới và bản thân, giữ vai trò cốt lõi trong kết cấu ý thức.',
      ],
      [5, 'Kết cấu ý thức theo chiều sâu', 'Gồm tự ý thức, tiềm thức và vô thức.'],
    ],
  },
  {
    cue: 'Vật chất quyết định · Ý thức qua thực tiễn tác động trở lại',
    tip: 'Vẽ hai mũi tên. Ở chiều từ ý thức về vật chất, luôn ghi “qua thực tiễn” để nhớ khâu trung gian.',
    terms: [
      [
        2,
        'Vật chất quyết định ý thức',
        'Vật chất quy định nguồn gốc, nội dung, bản chất, sự vận động và phát triển của ý thức.',
      ],
      [
        3,
        'Tính độc lập tương đối của ý thức',
        'Ý thức có tính năng động, có thể tác động trở lại hiện thực qua hoạt động của con người trong các điều kiện khách quan.',
      ],
      [
        3,
        'Thực tiễn là khâu trung gian',
        'Ý thức định hướng mục tiêu và cách hành động. Chính hoạt động vật chất của con người tạo ra biến đổi trong hiện thực.',
      ],
      [
        4,
        'Phát huy tính năng động chủ quan',
        'Chủ động vận dụng tri thức, ý chí và sáng tạo để hành động phù hợp với điều kiện và quy luật khách quan.',
      ],
    ],
  },
  {
    cue: 'Xem rộng · Chọn trọng tâm · Đặt đúng hoàn cảnh',
    tip: 'Khi phân tích một việc, liệt kê những liên hệ có thật, xác định liên hệ chủ yếu rồi nói rõ ở đâu, khi nào và trong điều kiện nào.',
    terms: [
      [
        1,
        'Mối liên hệ phổ biến',
        'Mọi sự vật, hiện tượng và các mặt của chúng đều tồn tại trong sự ràng buộc, quy định và tác động lẫn nhau.',
      ],
      [
        2,
        'Tính chất của mối liên hệ',
        'Có tính khách quan, phổ biến và đa dạng, phong phú. Vai trò của từng mối liên hệ tùy điều kiện.',
      ],
      [
        3,
        'Quan điểm toàn diện',
        'Xem xét các mặt và mối liên hệ của sự vật, đánh giá vị trí của từng mối và tìm mối liên hệ chủ yếu.',
      ],
      [
        3,
        'Quan điểm lịch sử – cụ thể',
        'Đặt sự vật vào không gian, thời gian, giai đoạn và điều kiện cụ thể để nhận thức hoặc giải quyết nó.',
      ],
    ],
  },
  {
    cue: 'Xu hướng đi lên · Đường đi quanh co · Cái mới có kế thừa',
    slide: 175,
    tip: 'Khi nhẩm, phân biệt hướng chung với diễn biến từng lúc. Bài tự luận Word có tính kế thừa. Đáp án ngắn và slide 175 liệt kê khách quan, phổ biến và đa dạng.',
    terms: [
      [
        1,
        'Phát triển',
        'Vận động theo khuynh hướng đi lên từ thấp đến cao, từ đơn giản đến phức tạp hoặc từ kém hoàn thiện đến hoàn thiện hơn.',
      ],
      [
        2,
        'Quá trình phát triển quanh co',
        'Khuynh hướng chung đi lên có thể diễn ra qua những bước quanh co, gián đoạn hoặc thụt lùi tạm thời.',
      ],
      [
        3,
        'Tính kế thừa',
        'Cái mới giữ lại và cải biến có chọn lọc những yếu tố còn phù hợp của cái cũ.',
      ],
      [
        4,
        'Quan điểm phát triển',
        'Xem sự vật qua các giai đoạn vận động, nhận ra xu hướng và tạo điều kiện cho cái mới tiến bộ phát triển.',
      ],
    ],
  },
  {
    cue: 'Một sự vật · Nét lặp lại · Nét chỉ có ở nó',
    tip: 'Tưởng tượng một lớp học. Một sinh viên là cái riêng, một đặc điểm lặp lại ở nhiều bạn là cái chung, một nét chỉ có ở một bạn trong lớp là cái đơn nhất.',
    terms: [
      [1, 'Cái riêng', 'Một sự vật, hiện tượng hoặc quá trình xác định đang được xét.'],
      [
        1,
        'Cái chung',
        'Một mặt, thuộc tính hoặc quan hệ lặp lại ở nhiều cái riêng, tồn tại và biểu hiện thông qua chúng.',
      ],
      [1, 'Cái đơn nhất', 'Mặt hay thuộc tính chỉ có ở một cái riêng trong phạm vi đang so sánh.'],
      [
        2,
        'Chuyển hóa giữa cái chung và cái đơn nhất',
        'Trong điều kiện nhất định, một nét riêng biệt có thể phổ biến ra nhiều đối tượng. Một nét phổ biến cũng có thể thu hẹp dần.',
      ],
    ],
  },
  {
    cue: 'Sinh ra · Hỗ trợ · Làm cớ · Kết quả',
    tip: 'Dùng câu hỏi “cái gì thật sự sinh ra biến đổi?”. Việc xảy ra trước chỉ cho biết trình tự. Muốn kết luận nhân quả cần chỉ ra sự tác động và điều kiện.',
    terms: [
      [
        1,
        'Nguyên nhân',
        'Tác động lẫn nhau giữa các mặt trong một sự vật hoặc giữa các sự vật làm nảy sinh một biến đổi.',
      ],
      [
        1,
        'Điều kiện',
        'Hoàn cảnh hoặc yếu tố ảnh hưởng đến việc nguyên nhân phát huy tác dụng và kết quả xuất hiện.',
      ],
      [
        1,
        'Nguyên cớ',
        'Sự kiện liên hệ bề ngoài với biến đổi đang xét và có thể được viện dẫn, dù tự nó không sinh ra biến đổi ấy.',
      ],
      [
        1,
        'Kết quả',
        'Biến đổi phát sinh từ tác động của nguyên nhân trong những điều kiện cụ thể.',
      ],
    ],
  },
  {
    cue: 'Trong độ · Tới điểm nút · Có bước nhảy · Chất mới quy định lượng mới',
    slide: 251,
    tip: 'Hình dung nước được đun đến điểm sôi ở áp suất nhất định. Điểm nút là ngưỡng. Sự chuyển từ lỏng sang hơi là biến đổi về chất. Khi trình bày, nhớ cả chiều chất mới tác động trở lại lượng.',
    terms: [
      [1, 'Chất', 'Tính quy định khách quan làm cho sự vật là nó và phân biệt nó với sự vật khác.'],
      [
        1,
        'Lượng',
        'Tính quy định khách quan biểu hiện qua số lượng, quy mô, trình độ, tốc độ hoặc nhịp điệu vận động của sự vật.',
      ],
      [
        2,
        'Độ',
        'Khoảng giới hạn mà trong đó lượng có thể thay đổi trong khi chất cơ bản được giữ.',
      ],
      [
        2,
        'Điểm nút',
        'Giới hạn mà tại đó sự biến đổi về lượng đã đủ để dẫn đến sự thay đổi về chất.',
      ],
      [2, 'Bước nhảy', 'Quá trình chuyển hóa về chất do sự thay đổi về lượng trước đó gây nên.'],
    ],
  },
  {
    cue: 'Cùng tồn tại · Tác động trái chiều · Giải quyết và chuyển hóa',
    tip: 'Nói đủ hai mặt của mâu thuẫn. Các mặt đối lập vừa cần nhau để tồn tại trong chỉnh thể vừa tác động theo xu hướng bài trừ nhau.',
    terms: [
      [
        1,
        'Mặt đối lập',
        'Các mặt, thuộc tính hoặc khuynh hướng vận động trái ngược nhau tồn tại trong một chỉnh thể.',
      ],
      [
        2,
        'Thống nhất của các mặt đối lập',
        'Các mặt nương tựa, ràng buộc và làm tiền đề cho nhau. Sự thống nhất có tính tương đối và có điều kiện.',
      ],
      [
        2,
        'Đấu tranh của các mặt đối lập',
        'Các mặt tác động theo xu hướng bài trừ, phủ định lẫn nhau. Sự đấu tranh có tính tuyệt đối, gắn với vận động.',
      ],
      [
        3,
        'Giải quyết mâu thuẫn',
        'Khi có những điều kiện thích hợp, sự đấu tranh đưa đến chuyển hóa, sự vật biến đổi và có thể nảy sinh mâu thuẫn mới.',
      ],
    ],
  },
  {
    cue: 'Có dữ liệu · Nảy vấn đề · Đem áp dụng · Kiểm lại',
    tip: 'Tưởng tượng một lần thử nghiệm. Việc quan sát cho dữ liệu, vấn đề buộc bạn tìm lời giải, tri thức quay lại phục vụ công việc và kết quả giúp kiểm tra tri thức.',
    terms: [
      [
        3,
        'Cơ sở của nhận thức',
        'Thực tiễn cung cấp đối tượng, tài liệu và kinh nghiệm cho quá trình hình thành tri thức.',
      ],
      [
        3,
        'Động lực của nhận thức',
        'Nhu cầu và vấn đề nảy sinh từ hoạt động thực tế thúc đẩy con người tìm hiểu, phát triển tri thức.',
      ],
      [
        3,
        'Mục đích của nhận thức',
        'Tri thức hướng tới phục vụ hoạt động cải biến tự nhiên và xã hội của con người.',
      ],
      [
        3,
        'Tiêu chuẩn của chân lý',
        'Thông qua thực tiễn, con người kiểm nghiệm tri thức có phù hợp với hiện thực khách quan hay không.',
      ],
    ],
  },
  {
    cue: 'Ai và dùng gì · Sở hữu, quản lý, phân phối',
    tip: 'Hỏi “ai lao động, dùng gì?” để nhớ lực lượng sản xuất. Hỏi “ai sở hữu, ai quản lý, chia thế nào?” để nhớ ba mặt của quan hệ sản xuất.',
    terms: [
      [
        1,
        'Lực lượng sản xuất',
        'Sự kết hợp giữa người lao động và tư liệu sản xuất tạo nên năng lực thực tế để sản xuất của cải vật chất.',
      ],
      [
        1,
        'Tư liệu sản xuất',
        'Gồm tư liệu lao động và đối tượng lao động được sử dụng trong quá trình sản xuất.',
      ],
      [
        1,
        'Quan hệ sản xuất',
        'Quan hệ kinh tế giữa người với người trong quá trình sản xuất, gồm sở hữu, tổ chức quản lý và phân phối.',
      ],
      [
        2,
        'Sự phù hợp của quan hệ sản xuất',
        'Quan hệ sản xuất phù hợp với trình độ lực lượng sản xuất thì thúc đẩy phát triển. Khi không phù hợp, nó có thể kìm hãm.',
      ],
    ],
  },
  {
    cue: 'Lực lượng sản xuất · Quan hệ sản xuất · Kiến trúc thượng tầng',
    tip: 'Nhẩm ba yếu tố của hình thái trước. Sau đó giải thích vì sao xã hội biến đổi theo quy luật khách quan trong điều kiện lịch sử cụ thể của từng nước.',
    terms: [
      [
        1,
        'Hình thái kinh tế – xã hội',
        'Xã hội ở một giai đoạn lịch sử với kiểu quan hệ sản xuất đặc trưng, phù hợp với trình độ lực lượng sản xuất và có kiến trúc thượng tầng tương ứng.',
      ],
      [
        2,
        'Cơ sở hạ tầng',
        'Toàn bộ những quan hệ sản xuất hợp thành cơ cấu kinh tế của một xã hội nhất định.',
        309,
      ],
      [
        2,
        'Kiến trúc thượng tầng',
        'Hệ thống quan điểm xã hội và các thiết chế tương ứng được hình thành trên một cơ sở hạ tầng nhất định.',
        311,
      ],
      [
        2,
        'Quá trình lịch sử – tự nhiên',
        'Sự phát triển của các hình thái diễn ra theo quy luật khách quan, thông qua hoạt động của con người trong những điều kiện lịch sử cụ thể.',
      ],
    ],
  },
  {
    cue: 'Vì sao ra đời · Có dấu hiệu gì · Làm gì · Tổ chức ra sao',
    slide: 335,
    tip: 'Nếu đề hỏi đặc trưng, bám nguồn được hỏi. Bài tự luận Word nêu lãnh thổ, quyền lực công cộng và thuế khóa. Slide 335 liệt kê thêm chủ quyền và quyền ban hành, thực hiện pháp luật.',
    terms: [
      [
        1,
        'Nguồn gốc trực tiếp của nhà nước',
        'Mâu thuẫn giai cấp đối kháng phát triển đến mức không thể điều hòa.',
      ],
      [
        3,
        'Ba đặc trưng trong bài tự luận Word',
        'Quản lý dân cư theo lãnh thổ, thiết lập quyền lực công cộng đặc biệt và duy trì hệ thống thuế khóa.',
      ],
      [
        4,
        'Chức năng xã hội của nhà nước',
        'Tổ chức và quản lý những công việc chung cần thiết cho đời sống xã hội.',
      ],
      [
        5,
        'Kiểu nhà nước',
        'Chỉ bộ máy quyền lực thuộc giai cấp nào, tồn tại trên cơ sở kinh tế nào và tương ứng với hình thái kinh tế – xã hội nào.',
      ],
      [5, 'Hình thức nhà nước', 'Cách thức tổ chức và phương thức thực hiện quyền lực nhà nước.'],
    ],
  },
  {
    cue: 'Hai mặt · Tổng hòa quan hệ · Hai vai trò trong lịch sử',
    tip: 'Nhẩm theo ba lớp. Sinh học là tiền đề tự nhiên. Bản chất con người được xét trong các quan hệ xã hội. Con người tiếp nhận hoàn cảnh lịch sử và cũng tác động để thay đổi hoàn cảnh ấy.',
    terms: [
      [
        1,
        'Mặt sinh học của con người',
        'Cơ thể, nhu cầu tự nhiên và các quy luật sinh học tạo nền tảng vật chất cho sự tồn tại của con người.',
      ],
      [
        1,
        'Mặt xã hội của con người',
        'Hình thành và phát triển qua lao động, giao tiếp và các quan hệ xã hội.',
      ],
      [
        2,
        'Bản chất con người',
        'Theo C. Mác, trong tính hiện thực của nó, bản chất con người là tổng hòa các quan hệ xã hội.',
      ],
      [
        2,
        'Sản phẩm của lịch sử',
        'Con người được hình thành trong điều kiện lịch sử – xã hội do các thế hệ trước để lại.',
      ],
      [
        2,
        'Chủ thể sáng tạo lịch sử',
        'Bằng hoạt động thực tiễn, con người tác động vào hoàn cảnh, tạo ra giá trị mới và góp phần biến đổi đời sống xã hội.',
      ],
    ],
  },
]

export const keywordLessons = essays.map((essay, index) => {
  const { cue, tip, terms, slide } = groups[index]
  return {
    essay,
    cue,
    tip,
    slide,
    exercise: keywordExercises[index],
    terms: terms.map(([section, title, meaning, slide], position) => ({
      id: essay.n + '-' + (position + 1),
      title,
      meaning,
      essay,
      slide,
      sectionNumber: section,
      section: essay.source.sections[section - 1].heading.replace(/^(?:\*\s*|[a-z]\)\s*)|:$/g, ''),
    })),
  }
})

export const keywordBank = keywordLessons.flatMap((lesson) => lesson.terms)
