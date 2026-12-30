# Ôn Triết

Ứng dụng React và Vite chạy trong trình duyệt. Mở trực tiếp `dist/index.html` để ôn ngoại tuyến. Giữ `slide.pdf` và `de-cuong.docx` cạnh tệp HTML để dùng được các liên kết tài liệu gốc.

## Cách ôn

- Thanh chính có **Tổng quan**, **Ôn tập** và **Thi thử**. Vào **Ôn tập** để mở Tự luận, Câu hỏi ngắn, Từ khóa, Thẻ nhớ và Trò chơi. Biểu tượng dấu trang cạnh nút đổi giao diện mở các câu đã lưu.

- Trong **Luyện viết**, nhập bài và chọn **Chấm bài**. Điểm tham khảo trên thang 5 được tính bằng cách nhận diện các nhóm cụm từ theo dàn ý riêng của từng đề. Mở từng mục để đọc gợi ý. Khi chỉnh bài, điểm cũ được ẩn cho đến lần chấm tiếp theo. Cách chấm này không kiểm chứng được toàn bộ ngữ nghĩa hay chất lượng lập luận. Thang chia điểm là gợi ý luyện tập của ứng dụng. Phần thi thử vẫn dùng tự chấm sau khi nộp.

- Chọn một chương để xem chủ đề. Mỗi chủ đề có đề luyện, dàn ý, ví dụ, liên kết slide, bài tham khảo và ô luyện viết.
- Vào **Tự kiểm tra** để trình bày từng ý trước khi mở lời giải. Dấu tích được lưu riêng cho từng chủ đề. Nút **Đọc toàn bài** trong phần tham khảo mở tất cả các mục.
- **Từ khóa** có 64 thuật ngữ và 15 tình huống luyện tập. Học theo 3 bước **Nắm ý → Tự nhớ → Vận dụng**. Tự giải thích trước khi mở ý chính rồi đánh dấu từ còn thiếu. Lịch ôn theo từng từ được lưu trong trình duyệt. Mỗi thuật ngữ dẫn đến đúng mục Word và slide khi có trang đối chiếu.
- **Trò chơi** dùng cùng bộ từ khóa. **Chọn từ khóa** giải thích đáp án và cho luyện lại câu sai. **Ghép cặp** cho chọn từ hoặc nghĩa trước, cộng số cặp đúng và ghi nhận số lần ghép sai trong lượt.
- **Thẻ nhớ** gồm 75 thẻ kiến thức cho 15 chủ đề tự luận và đủ 60 câu ngắn từ Word. Chạm bất kỳ chỗ nào trên thẻ để lật. Dùng Tab để chọn thẻ rồi nhấn Enter hoặc Space để lật. Sau đó chọn **Quên**, **Nhớ một phần** hoặc **Nhớ đủ** bằng phím 1, 2 hoặc 3. Lượt đề xuất ưu tiên thẻ đến hạn, tối đa 16 thẻ mỗi lượt và tối đa 8 thẻ mới. Thẻ quên được xếp lại tối đa một lần trong lượt. Thẻ nhớ một phần được hẹn trong vòng một ngày. Thẻ đến hạn và nhớ đủ được giãn lịch theo mốc 1, 3, 7, 14 và 30 ngày. Ôn sớm và nhớ đủ giữ nguyên hạn.
- **Tra cứu trong 357 slide** chia PDF thành 46 mục, hỗ trợ tìm không dấu theo tiêu đề và lớp chữ của từng trang. Các trang ảnh có thể cần xem trực tiếp. Trình xem PDF của trình duyệt quyết định việc nhảy đến số trang đã chọn.
- Trong mục **Câu hỏi ngắn**, viết thử rồi mở đáp án. Có thể lọc theo chương, trạng thái, câu trọng tâm hoặc mở rộng.
- Bấm **Đánh dấu đã thuộc** để cập nhật tiến độ trên tổng số 75 câu. Dùng biểu tượng dấu trang để lưu riêng câu cần ôn lại.
- Mỗi lượt **Thi thử** kéo dài 90 phút. 10 câu ngắn thuộc 10 chủ đề khác nhau, mỗi câu 0,5 điểm. Một câu tự luận 5 điểm. Đề được tạo ngẫu nhiên. Tự đối chiếu và cho điểm sau khi nộp.
- Thời gian thi tiếp tục chạy khi đóng trang. Nếu đã quá hạn, bài được nộp khi mở lại. Nên dùng một tab duy nhất. Dữ liệu lưu trong localStorage của trình duyệt, không đồng bộ giữa các thiết bị. Xóa dữ liệu trình duyệt có thể làm mất lịch sử.

## Nguồn và cách biên soạn

- `src/outline-scope.js` chép danh mục của ảnh đề cương cuối kỳ. Ba chương lần lượt có 1, 10 và 4 mục. Đề luyện viết được biên soạn theo các mục này.
- `src/outline-word.json` được trích trực tiếp từ `public/de-cuong.docx`. Tab **Đề cương Word** và đáp án câu ngắn lấy từ tệp này. Các đoạn bị ngắt trang được nối lại. Mục **Đối chiếu tài liệu** ghi những chỗ cần đọc thêm hoặc khác cách trình bày, gồm cả lỗi lặp trong đáp án câu 58.
- Có thể chạy `python scripts/outline-source.py` để so dữ liệu trên web với bản Word đang đóng gói. Tùy chọn `--write` tạo lại dữ liệu từ bản Word đã đối chiếu.
- `src/flashcard-content.js` chứa các thẻ trọng tâm và vị trí mục nguồn trong Word. Thẻ câu 58 dùng định nghĩa theo slide 338 vì đáp án Word có cụm từ lặp. `src/review.js` chứa gợi ý và câu kiểm tra mức hiểu trong trang tự luận.
- `src/course.js` chứa dàn ý, ví dụ và số trang theo PDF 357 slide. Slide đầu lưu ý một số khái niệm có thể khác giáo trình mới. Khi cần đối chiếu, ưu tiên giáo trình theo yêu cầu của giảng viên.
- Đề thi thử lấy câu 1–50 vì bám sát 15 chủ đề. Câu 51–60 vẫn có trong phần ôn mở rộng. Tỷ lệ câu ngắn theo chương 1, 2, 3 lần lượt là 1, 6, 3 để phủ cả ba chương. Cách chia này là lựa chọn luyện tập. Đề cương không ấn định tỷ lệ hay thang điểm chi tiết cho từng ý.

## Nguồn đối chiếu

Tab **Từ khóa** áp dụng tự gợi nhớ trước khi đối chiếu theo [Roediger & Karpicke, 2006](https://pubmed.ncbi.nlm.nih.gov/16507066/), chia lịch ôn theo [Dunlosky và cộng sự, 2013](https://doi.org/10.1177/1529100612453266) và thêm câu vận dụng theo hướng luyện chuyển giao của [Butler, 2010](https://pubmed.ncbi.nlm.nih.gov/20804289/). Các nghiên cứu này hỗ trợ phương pháp học. Hiệu quả của bản triển khai trên trang chưa được đo bằng thử nghiệm với người học.

Phạm vi ôn thi bám theo tài liệu của lớp. [Giới thiệu của NXB Chính trị quốc gia Sự thật](https://nxbctqg.org.vn/giao-trinh-triet-hoc-mac-lenin-danh-cho-bac-dai-hoc-he-khong-chuyen-ly-luan-chinh-tri-.html) xác nhận kết cấu ba chương của giáo trình hệ không chuyên. Chưa đối chiếu từng dòng với toàn văn ấn bản 2024. Có thể xem thêm phần phân loại bước nhảy trong [tài liệu Trường ĐH Sư phạm Huế](https://www.dhsphue.edu.vn/media/db_html_cmp_010702/20150313085300_dcontap_triet_ml__1_.pdf#page=30). Thao tác lật, trộn và tự phân loại thẻ tham khảo [hướng dẫn Quizlet](https://help.quizlet.com/hc/en-ca/articles/360030988091-Studying-with-Flashcards).

## Phát triển

Trên máy Windows này, mở PowerShell trong thư mục `TrietHoc` rồi chạy `.\dev.cmd`. Khi đã có `node_modules`, tệp này khởi động Vite trực tiếp bằng Node.js trên máy hoặc bản Node.js đi kèm Codex. Mở địa chỉ Local hiện trong terminal. Giữ cửa sổ đó mở khi dùng web và nhấn Ctrl+C để dừng.

Dùng Node.js và npm trong thư mục này.

```sh
npm ci
npm run dev
npm run build
```

Vite đóng gói React, CSS, font và hình minh họa vào HTML. Hai tài liệu trong `public` được chép sang `dist` khi build. Không cần máy chủ ứng dụng hoặc khóa API.
