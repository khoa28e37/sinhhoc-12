# sinhhoc-12

Ứng dụng ôn tập Sinh học 12 học kì I năm học 2026–2027. Chạy ngoại tuyến, không cần tài khoản hay cài đặt.

## Bắt đầu

Trên GitHub, chọn **Code → Download ZIP**, giải nén rồi mở **index.html** bằng Edge hoặc Chrome. Giữ nguyên cấu trúc thư mục sau khi giải nén.

- **Luyện nhanh** chọn 10 câu hoặc ý ngẫu nhiên. Luyện theo chủ đề để làm hết từng phần.
- Xem lời giải ngay sau khi trả lời. Có thể bật tự chuyển sau 1 giây khi đúng.
- **Ôn câu sai** lưu những câu bạn trả lời sai ở lần gần nhất. Trả lời đúng để gỡ câu khỏi danh sách. Tiến độ chỉ lưu trong trình duyệt hiện tại. Đổi đường dẫn tệp, đổi thiết bị hay xóa dữ liệu trình duyệt có thể làm mất tiến độ.
- **Thi thử** chỉ hiện đáp án sau khi nộp. Chọn đáp án để đi tiếp hoặc dùng Quay lại để sửa. Khi điền số, dùng 6,25 hoặc 6.25, bỏ ký hiệu phần trăm. Tải lại trang sẽ kết thúc lượt đang làm.

## [Kho đề gốc và chuyên đề](https://khoa28e37.github.io/sinhhoc-12/de.html)

403 câu luyện tập kèm hình, đáp án và lời giải tham khảo. Mỗi nhóm đúng/sai gồm bốn ý được tính là một câu.

- File 1 gồm đề 1–2, file 2 gồm đề 3–5 và file 3 gồm đề 6–7. Mỗi đề có 28 câu.
- Chuyên đề gồm 207 câu thuộc Bài 8–11, đã bỏ Bài 7.
- Giữ số thứ tự trên bản in. Dùng liên kết xem trang để đối chiếu hình và dữ kiện. Một số câu có ghi chú về dữ kiện thiếu hoặc nhiều đáp án hợp lý.
- Kho đề lưu tiến độ và danh sách câu sai riêng. Giao diện nằm trong de.html và de.js, dữ liệu trong data.js và ảnh trong thư mục de.

## Luyện nhanh và thi thử

58 câu và ý tự biên soạn theo các dạng trong 7 đề ôn tập, chuyên đề và ma trận học kì I. Bài 11 không nằm trong chế độ thi thử.

| Chủ đề | Chọn một | Ý đúng/sai | Điền số |
|---|---:|---:|---:|
| Đột biến NST | 8 | 4 | 2 |
| Bài 8 · Mendel | 4 | 4 | 1 |
| Bài 9 · Mở rộng Mendel | 3 | 0 | 1 |
| Bài 10 · Giới tính | 7 | 4 | 2 |

Đề bám số lượng và chủ đề, chưa phân loại từng câu theo mức độ nhận thức. Phần B có 3 nhóm, mỗi nhóm 4 ý được trình bày lần lượt. Các lượt thi dùng lại cùng 12 ý, có đảo thứ tự trong nhóm. Phần A và C mỗi câu 0,25 điểm. Ma trận ghi 1 điểm mỗi nhóm B. Ứng dụng tạm tính 0 / 0,1 / 0,25 / 0,5 / 1 điểm cho 0 đến 4 ý đúng.

## Mã nguồn

- index.html chứa giao diện và CSS.
- app.js quản lý luyện tập, chọn đề, chấm điểm và lưu tiến độ.
- questions.js chứa dữ liệu. Thêm dòng mới vào cuối chuỗi để giữ mã câu cũ. Dùng dấu | ngăn cách chủ đề, câu hỏi, đáp án, lời giải và ba phương án nhiễu nếu là câu chọn một. Chủ đề 0–4 tương ứng thứ tự bảng trên và Bài 11. Dùng dấu chấm cho đáp án thập phân trong mã nguồn.
