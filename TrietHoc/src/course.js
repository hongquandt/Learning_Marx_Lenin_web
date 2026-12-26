import practiceQuestions from './short.json'
import word from './outline-word.json'
import { outlineChapters, outlineTopics } from './outline-scope'
import { lessons } from './review'

export const chapters = outlineChapters.map((chapter) => chapter.title)

const verifiedNotes = {
  6: 'Phần tự luận Chương 2, câu 1 có định nghĩa đầy đủ, mở đầu bằng cụm “Vật chất là một phạm trù triết học”.',
  11: 'Phần tự luận Chương 2, câu 2 còn trình bày kết cấu theo chiều sâu gồm tự ý thức, tiềm thức và vô thức.',
  19: 'Đáp án ngắn và slide 175 liệt kê ba tính chất. Phần tự luận Chương 2, câu 5 còn trình bày tính kế thừa.',
  39: 'Phần tự luận Chương 3, câu 2 nêu đủ ba yếu tố gồm lực lượng sản xuất, quan hệ sản xuất và kiến trúc thượng tầng.',
  44: 'Phần tự luận Chương 3, câu 3 nêu ba đặc trưng gồm quản lý dân cư theo lãnh thổ, quyền lực công cộng và hệ thống thuế khóa. Slide 335 trình bày năm đặc trưng, gồm cả chủ quyền quốc gia và quyền ban hành, thực hiện pháp luật.',
  58: 'Dòng đáp án Word có cụm từ lặp. Slide 338 nêu hai vế là sinh hoạt vật chất và các điều kiện sinh hoạt vật chất của xã hội.',
}

export const questions = word.questions.map(({ number, title, paragraphs }, index) => ({
  ...practiceQuestions[index],
  title,
  answer: paragraphs.join(' ').replace(/^Đáp án:\s*/, ''),
  sourceNote: verifiedNotes[number],
}))

const material = [
  [
    'Khái lược về triết học',
    '9–26, 43–59',
    'Trình bày khái niệm và nguồn gốc của triết học. Phân tích hai mặt của vấn đề cơ bản của triết học và cách giải quyết của các trường phái.',
    [
      practiceQuestions[0].answer,
      'Nguồn gốc nhận thức gắn với sự tích lũy tri thức, khả năng trừu tượng hóa và khái quát hóa. Nguồn gốc xã hội gắn với phân công lao động, phân hóa giai cấp và sự tách biệt lao động trí óc với lao động chân tay.',
      'Vấn đề cơ bản là quan hệ giữa tư duy và tồn tại. Về bản thể luận, chủ nghĩa duy vật coi vật chất có trước và quyết định ý thức. Chủ nghĩa duy tâm coi tinh thần có trước và quyết định vật chất.',
      'Về nhận thức luận, thuyết khả tri khẳng định con người có thể nhận thức thế giới. Thuyết bất khả tri phủ nhận hoặc giới hạn khả năng nhận thức bản chất của thế giới.',
    ],
    'Khi nghiên cứu một trận động đất, câu hỏi nó có tồn tại độc lập với nhận thức của ta hay không thuộc mặt thứ nhất. Câu hỏi ta có thể hiểu cơ chế gây ra nó hay không thuộc mặt thứ hai.',
  ],
  [
    'Định nghĩa vật chất của V.I. Lênin',
    '119–127',
    'Nêu định nghĩa vật chất của V.I. Lênin. Phân tích nội dung và ý nghĩa phương pháp luận của định nghĩa.',
    [
      'Nêu bối cảnh những phát hiện vật lý cuối thế kỷ XIX, đầu thế kỷ XX và hạn chế của việc đồng nhất vật chất với một dạng vật thể cụ thể.',
      '“' + practiceQuestions[5].answer.slice(0, -1) + '”.',
      'Phân biệt phạm trù triết học với vật thể cụ thể. Tồn tại khách quan là thuộc tính chung nhất. Vật chất tác động trực tiếp hoặc gián tiếp vào giác quan, gây ra cảm giác.',
      'Cảm giác phản ánh hiện thực. Vật chất có trước, ý thức có sau và con người có thể nhận thức thế giới.',
      'Định nghĩa bác bỏ duy tâm và bất khả tri, khắc phục duy vật siêu hình, mở đường cho khoa học. Tính khách quan của tồn tại xã hội là cơ sở gắn duy vật biện chứng với duy vật lịch sử. Khi hành động phải xuất phát từ thực tế khách quan.',
    ],
    'Sóng vô tuyến tồn tại dù ta không trực tiếp nhìn thấy. Thiết bị thu giúp con người nhận biết và nghiên cứu tác động của sóng.',
  ],
  [
    'Nguồn gốc, bản chất và kết cấu của ý thức',
    '136–150',
    'Phân tích nguồn gốc, bản chất và kết cấu của ý thức theo quan điểm duy vật biện chứng.',
    [
      'Nguồn gốc tự nhiên gồm bộ óc người và thế giới khách quan tác động vào bộ óc thông qua quá trình phản ánh.',
      'Nguồn gốc xã hội gồm lao động và ngôn ngữ. Lao động làm nảy sinh nhu cầu giao tiếp, ngôn ngữ giúp khái quát và truyền đạt kinh nghiệm.',
      'Ý thức là hình ảnh chủ quan của thế giới khách quan, là sự phản ánh năng động, sáng tạo và mang bản chất xã hội.',
      'Theo chiều ngang, phân tích tri thức, tình cảm, niềm tin, lý trí và ý chí. Tri thức giữ vai trò cốt lõi. Theo chiều sâu, phân biệt tự ý thức, tiềm thức và vô thức.',
    ],
    'Cùng quan sát một thí nghiệm, mỗi sinh viên có thể đặt giả thuyết khác nhau do tri thức và kinh nghiệm đã tích lũy. Thảo luận giúp họ điều chỉnh cách hiểu.',
  ],
  [
    'Mối quan hệ giữa vật chất và ý thức',
    '151–155',
    'Phân tích quan hệ biện chứng giữa vật chất và ý thức. Rút ra ý nghĩa phương pháp luận và liên hệ với việc học tập.',
    [
      'Vật chất có trước và quyết định nguồn gốc, nội dung, bản chất cùng sự vận động và phát triển của ý thức.',
      'Ý thức có tính độc lập tương đối. Ý thức định hướng mục tiêu, lựa chọn phương pháp và tác động trở lại vật chất thông qua hoạt động thực tiễn.',
      'Phản ánh đúng có thể thúc đẩy sự phát triển. Phản ánh sai có thể dẫn đến hành động cản trở sự phát triển.',
      'Tôn trọng hiện thực và quy luật khách quan, đồng thời phát huy tính chủ động, sáng tạo. Tránh duy ý chí lẫn thụ động, trông chờ.',
    ],
    'Dựa vào thời gian còn lại và kết quả thi thử, sinh viên chọn phần kiến thức yếu để luyện viết mỗi ngày. Kế hoạch chỉ cải thiện kết quả khi được thực hiện.',
  ],
  [
    'Nguyên lý về mối liên hệ phổ biến',
    '162–170',
    'Trình bày nguyên lý về mối liên hệ phổ biến. Phân tích quan điểm toàn diện và quan điểm lịch sử – cụ thể.',
    [
      'Mối liên hệ là sự quy định, tác động và chuyển hóa lẫn nhau giữa các sự vật hoặc giữa các mặt của một sự vật.',
      'Các sự vật đều tồn tại trong mối liên hệ. Cơ sở của mối liên hệ phổ biến là tính thống nhất vật chất của thế giới.',
      'Phân tích tính khách quan, tính phổ biến và tính đa dạng, phong phú. Phân biệt liên hệ bên trong và bên ngoài, chủ yếu và thứ yếu.',
      'Xem xét toàn diện nhưng có trọng tâm, trong điều kiện không gian và thời gian xác định. Tránh phiến diện, chiết trung và ngụy biện.',
    ],
    'Muốn giải thích điểm thấp, cần xem cả cách học, thời lượng, nền tảng kiến thức và hoàn cảnh lúc thi. Nếu sinh viên nhớ định nghĩa nhưng thiếu lập luận, nên ưu tiên luyện viết.',
  ],
  [
    'Nguyên lý về sự phát triển',
    '171–176',
    'Phân tích nguyên lý về sự phát triển và ý nghĩa phương pháp luận. Vận dụng quan điểm phát triển vào học tập.',
    [
      'Phát triển là vận động theo khuynh hướng đi lên từ thấp đến cao, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn.',
      'Nguồn gốc bên trong là mâu thuẫn của sự vật. Quá trình có thể quanh co, có bước lùi tạm thời. Cái mới kế thừa có chọn lọc yếu tố tích cực của cái cũ.',
      'Slide 175 nêu tính khách quan, phổ biến và đa dạng. Phần tự luận của đề cương phân tích thêm tính kế thừa.',
      'Nhìn sự vật trong quá trình vận động, nhận diện xu hướng và từng giai đoạn, ủng hộ cái mới tiến bộ, tránh định kiến và bảo thủ.',
    ],
    'Khi tập viết tự luận, điểm có thể giảm lúc chuyển từ học thuộc sang tự lập luận. Cần theo dõi nhiều bài viết và giữ những kỹ năng cũ còn hữu ích.',
  ],
  [
    'Cái riêng và cái chung',
    '180–189',
    'Phân tích quan hệ biện chứng giữa cái riêng, cái chung và cái đơn nhất. Rút ra ý nghĩa phương pháp luận.',
    [
      'Cái riêng là một sự vật hoặc quá trình cụ thể. Cái chung là thuộc tính lặp lại ở nhiều cái riêng. Cái đơn nhất chỉ có ở một cái riêng trong phạm vi xét.',
      'Cái chung chỉ tồn tại trong và thông qua cái riêng. Cái riêng luôn liên hệ với cái chung.',
      'Cái riêng phong phú hơn vì còn chứa cái đơn nhất. Cái chung sâu sắc hơn khi phản ánh những liên hệ bản chất, ổn định.',
      'Cái chung và cái đơn nhất có thể chuyển hóa trong điều kiện nhất định. Từ nhiều trường hợp riêng, tìm cái chung và cụ thể hóa nó khi áp dụng.',
    ],
    'Một cách ghi chú ban đầu chỉ được một sinh viên sử dụng. Khi cả nhóm thấy hiệu quả và áp dụng, đặc điểm đơn nhất ấy trở thành cái chung của nhóm.',
  ],
  [
    'Nguyên nhân và kết quả',
    '190–197',
    'Phân tích cặp phạm trù nguyên nhân và kết quả. Phân biệt nguyên nhân với điều kiện, nguyên cớ và nêu ý nghĩa phương pháp luận.',
    [
      'Nguyên nhân là sự tác động lẫn nhau sinh ra biến đổi. Kết quả là biến đổi do tác động ấy tạo ra. Điều kiện có thể thúc đẩy hoặc cản trở tác động đó. Nguyên cớ chỉ có liên hệ bề ngoài, tự nó không sinh ra kết quả.',
      'Quan hệ nhân quả có tính khách quan, phổ biến và tất yếu trong những điều kiện xác định. Đi trước về thời gian chưa đủ để kết luận quan hệ nhân quả.',
      'Một nguyên nhân có thể sinh nhiều kết quả, một kết quả có thể do nhiều nguyên nhân. Kết quả tác động trở lại nguyên nhân và có thể là nguyên nhân trong quan hệ tiếp theo.',
      'Xác định đúng nguyên nhân chủ yếu, xét điều kiện cụ thể và tận dụng tác động tích cực của kết quả.',
    ],
    'Luyện nhớ chủ động giúp trả lời nhanh hơn. Kết quả tốt lại tăng động lực luyện tập, từ đó tác động trở lại quá trình học.',
  ],
  [
    'Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại',
    '235–253',
    'Phân tích quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại. Nêu ý nghĩa phương pháp luận và ví dụ.',
    [
      'Chất là sự thống nhất hữu cơ của những thuộc tính làm cho sự vật là nó. Lượng biểu hiện quy mô, số lượng, trình độ và nhịp độ vận động.',
      'Độ là khoảng giới hạn trong đó lượng thay đổi nhưng chất cơ bản được giữ. Điểm nút là giới hạn mà tại đó sự thay đổi về lượng dẫn tới thay đổi về chất.',
      'Lượng tích lũy đến điểm nút, trong điều kiện thích hợp sẽ diễn ra bước nhảy làm chất mới xuất hiện.',
      'Chất mới tác động trở lại lượng, tạo quy mô, trình độ hoặc nhịp độ mới. Quy luật chỉ ra cách thức của sự phát triển.',
      'Kiên trì tích lũy, tránh nóng vội. Khi đủ điều kiện cần thực hiện bước nhảy thích hợp, tránh bảo thủ.',
    ],
    'Ở áp suất 1 atm, đun nước tinh khiết đến khoảng 100 °C thì nước sôi. Tiếp tục cấp nhiệt làm nước chuyển dần sang thể hơi với thể tích riêng lớn hơn nhiều.',
  ],
  [
    'Quy luật thống nhất và đấu tranh giữa các mặt đối lập',
    '254–265',
    'Phân tích quy luật thống nhất và đấu tranh giữa các mặt đối lập. Vì sao mâu thuẫn là nguồn gốc, động lực của sự phát triển?',
    [
      'Mặt đối lập là những mặt có khuynh hướng biến đổi trái ngược nhau. Mâu thuẫn biện chứng là quan hệ vừa thống nhất vừa đấu tranh giữa chúng.',
      'Thống nhất là sự nương tựa, ràng buộc và làm tiền đề cho nhau, có tính tương đối. Đấu tranh là sự bài trừ, phủ định lẫn nhau, có tính tuyệt đối.',
      'Đấu tranh làm mâu thuẫn phát triển. Khi đủ điều kiện, mâu thuẫn được giải quyết, sự vật biến đổi và mâu thuẫn mới hình thành.',
      'Thừa nhận mâu thuẫn khách quan, xác định mâu thuẫn chủ yếu trong từng giai đoạn và chọn cách giải quyết phù hợp với tính chất của nó.',
    ],
    'Trong cơ thể, đồng hóa tổng hợp các chất còn dị hóa phân giải chúng. Hai quá trình có chiều hướng trái ngược, cùng làm nên quá trình trao đổi chất.',
  ],
  [
    'Thực tiễn và vai trò của thực tiễn đối với nhận thức',
    '288–294',
    'Trình bày khái niệm, các hình thức cơ bản và vai trò của thực tiễn đối với nhận thức. Rút ra bài học phương pháp luận.',
    [
      practiceQuestions[32].answer,
      'Ba hình thức cơ bản là sản xuất vật chất, hoạt động chính trị – xã hội và thực nghiệm khoa học. Sản xuất vật chất giữ vai trò cơ bản nhất.',
      'Thực tiễn là cơ sở cung cấp tư liệu, là động lực đặt ra nhu cầu, là mục đích ứng dụng tri thức và là tiêu chuẩn kiểm nghiệm chân lý.',
      'Thống nhất lý luận và thực tiễn. Xuất phát từ thực tế, thường xuyên kiểm tra, tổng kết và bổ sung lý luận. Tránh giáo điều và kinh nghiệm chủ nghĩa.',
    ],
    'Nhu cầu tăng năng suất đặt ra bài toán chọn giống. Dữ liệu đồng ruộng giúp hình thành giả thuyết, trồng thử kiểm nghiệm giả thuyết và kết quả được ứng dụng vào sản xuất.',
  ],
  [
    'Biện chứng giữa lực lượng sản xuất và quan hệ sản xuất',
    '302–307, 321–326',
    'Phân tích quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất. Liên hệ thực tiễn.',
    [
      'Lực lượng sản xuất là sự kết hợp giữa người lao động và tư liệu sản xuất. Người lao động là nhân tố quyết định, công cụ lao động phản ánh trình độ sản xuất.',
      'Quan hệ sản xuất là các quan hệ kinh tế giữa người với người trong sản xuất. Quan hệ sở hữu tư liệu sản xuất chi phối quan hệ tổ chức, quản lý và phân phối.',
      'Lực lượng sản xuất quyết định sự hình thành và biến đổi của quan hệ sản xuất. Khi lực lượng sản xuất phát triển, quan hệ cũ có thể trở thành lực cản.',
      'Quan hệ sản xuất có tính độc lập tương đối, có thể thúc đẩy khi phù hợp hoặc kìm hãm khi không phù hợp. Cần phát triển nhân lực, công nghệ và đổi mới tổ chức tương ứng.',
    ],
    'Khi xưởng chuyển sang dây chuyền tự động, cần đào tạo người vận hành, tổ chức lại nhóm bảo trì và điều chỉnh cách trả công theo kỹ năng, chất lượng sản phẩm.',
  ],
  [
    'Sự phát triển các hình thái kinh tế – xã hội là một quá trình lịch sử – tự nhiên',
    '318–329',
    'Phân tích nhận định sự phát triển của các hình thái kinh tế – xã hội là một quá trình lịch sử – tự nhiên. Liên hệ với Việt Nam.',
    [
      'Hình thái kinh tế – xã hội là xã hội ở một giai đoạn lịch sử nhất định với kiểu quan hệ sản xuất đặc trưng phù hợp với trình độ lực lượng sản xuất và kiến trúc thượng tầng tương ứng.',
      'Nguồn gốc sâu xa của sự biến đổi là sự phát triển của lực lượng sản xuất. Sự biến đổi của quan hệ sản xuất làm cơ sở kinh tế thay đổi và dẫn đến biến đổi kiến trúc thượng tầng.',
      'Lịch sử do con người tạo nên thông qua hoạt động thực tiễn trong những điều kiện cụ thể, chịu sự chi phối của các quy luật khách quan.',
      'Tiến trình chung có tính quy luật nhưng con đường mỗi dân tộc đa dạng. Trong những điều kiện nhất định, một quốc gia có thể bỏ qua một hoặc một số hình thái.',
    ],
    'Khi liên hệ Việt Nam, cần làm rõ việc phát triển lực lượng sản xuất, tiếp thu thành tựu khoa học và đổi mới quan hệ sản xuất phù hợp với điều kiện của thời kỳ quá độ.',
  ],
  [
    'Nhà nước',
    '332–335',
    'Phân tích nguồn gốc, bản chất, đặc trưng và chức năng của nhà nước. Phân biệt kiểu nhà nước và hình thức nhà nước.',
    [
      'Nguồn gốc sâu xa gắn với phát triển sản xuất, sự xuất hiện tư hữu và phân hóa giai cấp. Nguyên nhân trực tiếp là mâu thuẫn giai cấp không thể điều hòa.',
      'Theo quan điểm Mác – Lênin, nhà nước là tổ chức quyền lực chính trị mang bản chất của giai cấp thống trị, đồng thời thực hiện quản lý xã hội.',
      'Đề cương nêu quản lý dân cư theo lãnh thổ, quyền lực công cộng và thuế khóa. Slide 335 còn nêu chủ quyền quốc gia và quyền ban hành, thực hiện pháp luật.',
      'Xét theo tính chất, có chức năng thống trị chính trị và chức năng xã hội. Xét theo phạm vi, có đối nội và đối ngoại.',
      'Kiểu nhà nước phản ánh bản chất giai cấp gắn với cơ sở kinh tế. Hình thức nhà nước là cách tổ chức và thực hiện quyền lực nhà nước.',
    ],
    'Việc tổ chức hệ thống giao thông công cộng minh họa chức năng xã hội. Việc thiết lập quan hệ ngoại giao giữa các quốc gia minh họa chức năng đối ngoại.',
  ],
  [
    'Con người và bản chất con người',
    '349–355',
    'Trình bày quan điểm của triết học Mác – Lênin về con người. Phân tích luận điểm của C. Mác về bản chất con người và rút ra ý nghĩa phương pháp luận.',
    [
      'Con người là thực thể thống nhất giữa mặt sinh học và mặt xã hội. Mặt sinh học là tiền đề tự nhiên. Mặt xã hội hình thành qua lao động, giao tiếp và các quan hệ xã hội.',
      'Con người vừa là sản phẩm của lịch sử vừa là chủ thể sáng tạo lịch sử thông qua hoạt động thực tiễn.',
      '“Trong tính hiện thực của nó, bản chất con người là tổng hòa các quan hệ xã hội”. Các quan hệ kinh tế, chính trị, văn hóa, gia đình tác động qua lại trong những hoàn cảnh lịch sử xác định.',
      'Xem xét con người trong hoàn cảnh cụ thể. Kết hợp chăm lo đời sống vật chất, tinh thần, cải thiện các quan hệ xã hội và phát huy sự chủ động của cá nhân.',
    ],
    'Để giúp sinh viên phát triển, trường có thể kết hợp hỗ trợ sức khỏe, tạo môi trường hợp tác và trao cơ hội tự tổ chức dự án phục vụ cộng đồng.',
  ],
]

export const essays = material.map(([shortTitle, pages, prompt, outline, example], i) => ({
  n: i + 1,
  id: 'e' + (i + 1),
  ...outlineTopics[i],
  shortTitle,
  pages,
  prompt,
  outline,
  example,
  source: word.essays[i],
  lesson: lessons[i],
}))
export const bank = [...essays, ...questions]
export const byId = Object.fromEntries(bank.map((item) => [item.id, item]))

export function shuffle(items) {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = list[i]
    list[i] = list[j]
    list[j] = tmp
  }
  return list
}

// Sample distinct topics across all three chapters before choosing each short question.
export function makeExam() {
  const topics = [
    essays[0],
    ...shuffle(essays.slice(1, 11)).slice(0, 6),
    ...shuffle(essays.slice(11)).slice(0, 3),
  ]
  const shortIds = shuffle(topics).map(
    (t) => shuffle(questions.filter((q) => q.topic === t.n))[0].id,
  )
  const start = Date.now()
  return {
    start,
    end: start + 90 * 60 * 1000,
    ids: [...shortIds, shuffle(essays)[0].id],
    answers: {},
    marks: {},
    index: 0,
  }
}
