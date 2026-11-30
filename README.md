# Airdata · Du xuân rinh lộc

Bản hiện tại ở nhánh `main` là Airdata v9, được khôi phục từ bản web đang chạy trên Netlify và bổ sung map 5 châu đã duyệt cho màn mở đầu. Bàn chơi dùng tuyến 12 sân bay của bản v9. Bản prototype cũ còn trong lịch sử Git và các tài liệu bàn giao mô tả prototype đó.

## Chạy trên máy

Từ thư mục repo, chạy `python -m http.server 5173 --directory dist` (hoặc dùng `python3` nếu máy đặt tên lệnh như vậy), rồi mở `http://localhost:5173`. Mã và ảnh nằm trong `dist`. Game là web tĩnh và dùng dữ liệu mô phỏng.

## Cập nhật từ nhiều máy

- Clone cùng repo và bắt đầu từ `main`. Chạy `git pull --ff-only` trước khi sửa.
- Sửa mã hoặc ảnh trong `dist` và chạy thử trước khi commit. Push lên `main` hoặc mở pull request nếu đang làm cùng người khác.
- Nếu một máy còn bản cục bộ có thay đổi riêng, giữ bản đó để đối chiếu trước khi nhập thay đổi vào `main`.

## Triển khai

Project Netlify hiện hữu là `transcendent-pasca-49e9dd`. Liên kết project này với `AnthonyNguyen93/TetGame-Airdata`, chọn production branch `main`, để trống build command và dùng publish directory `dist`. Thiết lập thư mục đã được khai báo trong `netlify.toml`. Sau khi liên kết, Netlify sẽ triển khai từ các lần push lên `main` khi auto publishing được bật.

Link Netlify hiện hữu là https://transcendent-pasca-49e9dd.netlify.app/.
