# Airdata · Du xuân rinh lộc

Bản hiện tại ở nhánh `main` được phát triển từ Airdata v9 đã khôi phục từ Netlify và dùng map 5 châu đã duyệt làm bàn chơi chính. Tuyến bay có 22 điểm: 11 điểm thường (gồm 5 châu), 3 kho báu, 3 câu hỏi và 5 vali tin tức. Bản prototype cũ còn trong lịch sử Git.

**[Tài liệu bàn giao DEV](CODEX_HANDOFF.md)** có đặc tả gameplay, luật lượt, quà, dữ liệu, checklist kiểm thử và quy trình phát hành.

## Chạy trên máy

Từ thư mục repo, chạy `python -m http.server 5173 --directory dist` (hoặc dùng `python3` nếu máy đặt tên lệnh như vậy), rồi mở `http://localhost:5173`. Mã và ảnh nằm trong `dist`. Game là web tĩnh và dùng dữ liệu mô phỏng.

## Luật lượt trong bản thử

- Dừng tại một châu mở bưu thiếp quốc gia thuộc châu đó. Bưu thiếp chưa có được ưu tiên. Album lưu 86 ảnh quốc gia và có 5 ảnh đại diện châu lục.
- Điểm danh cộng 5 lượt. Chia sẻ thử cộng 2 mỗi lần, tối đa 4 lượt/ngày. Shop đã bán, tạo thẻ thành công và vé đầu tiên của F3 mới cộng 1 lượt cho mỗi mã duy nhất.
- Kỳ quét 02:00 giờ Việt Nam dùng tổng tiền vé ngày trước. Mốc 20 / 50 / 200 triệu đồng tương ứng 1 / 2 / 3 lượt theo bậc cao nhất. Mỗi 2 triệu đồng vé phát hành cộng thêm 1 lượt, tối đa 20 lượt.
- Hạn mức ngày theo giờ Việt Nam: nhiệm vụ 30 lượt, câu đúng 15 lượt, tổng lượt thưởng (kể cả kho báu) và số lần gieo tối đa 40.
- Menu có khu nhập kho câu hỏi, tin tức và dữ liệu giao dịch mô phỏng. Kỳ quét thử chỉ chạy khi trang đang mở. Việc phát lượt thật, xác minh chia sẻ và quét tự động khi trang đóng cần backend của Airdata. Hotel chưa có quy tắc cộng lượt.

## Cập nhật từ nhiều máy

- Clone cùng repo và bắt đầu từ `main`. Chạy `git pull --ff-only` trước khi sửa.
- Sửa mã hoặc ảnh trong `dist` và chạy thử trước khi commit. Push lên `main` hoặc mở pull request nếu đang làm cùng người khác.
- Nếu một máy còn bản cục bộ có thay đổi riêng, giữ bản đó để đối chiếu trước khi nhập thay đổi vào `main`.

## Triển khai

Project Netlify hiện hữu là `transcendent-pasca-49e9dd`. Liên kết project này với `AnthonyNguyen93/TetGame-Airdata`, chọn production branch `main`, để trống build command và dùng publish directory `dist`. Thiết lập thư mục đã được khai báo trong `netlify.toml`. Sau khi liên kết, Netlify sẽ triển khai từ các lần push lên `main` khi auto publishing được bật.

Link Netlify hiện hữu là https://transcendent-pasca-49e9dd.netlify.app/.
