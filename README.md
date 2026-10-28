# Bảo Gia Trần Tet Game

Prototype game Tết cho đại lý vé máy bay F2. Bản bàn giao ngày 28/10/2026.

## Chạy thử

Đây là web tĩnh, không có bước build hoặc dependency bắt buộc. Từ thư mục gốc, nếu đã có Python:

```sh
python -m http.server 5173 --directory dist
```

Mở http://localhost:5173. Trên máy dùng lệnh python3, thay python bằng python3. Nếu chưa có Python, yêu cầu Codex thiết lập một static server phù hợp với máy hiện tại. Không cần khóa API hay backend để chơi demo.

## Các file

- dist/index.html: giao diện HTML.
- dist/app.css: giao diện và bố cục desktop/mobile.
- dist/app.js: tương tác, camera, animation, modal, lưu tiến trình.
- dist/engine.js: luật chơi và dữ liệu game độc lập với giao diện.
- dist/assets/map.png: nền map đã xóa mascot, dùng trong game.
- dist/assets/mascot.png: mascot gốc nền trong suốt để di chuyển riêng.
- docs/map-approved-reference.png: ảnh concept map có mascot, chỉ để đối chiếu art direction.
- docs/concept-v0.2.md: concept và các quy tắc đề xuất/chờ duyệt.
- CODEX_HANDOFF.md: trạng thái hiện tại và việc làm tiếp.
- CODEX_START_PROMPT.md: prompt mở đầu để dán vào Codex.

## Dữ liệu thử

Khởi đầu 12 lượt; nút Booking thử cộng 2 lượt. Cách chơi có các nút thử nhanh. Quà và voucher hoàn toàn mô phỏng. Không kết nối hệ thống booking, thanh toán hoặc dữ liệu công ty. localStorage dùng khóa bgt-tet-demo-v1; tiến trình không đồng bộ giữa máy hoặc trình duyệt.

Một số font được tải từ Google Fonts và có font dự phòng. Ảnh và mã nguồn còn lại nằm trong repo. Không chứa cấu hình đăng nhập của website đang host. Nếu chạy game trên hosting mới, quyền truy cập của hosting đó phải cấu hình riêng.

## Lịch sử bàn giao

Mã nguồn được xuất từ bản đã phát hành của prototype tại commit cae9c6d1d695267a22b519684624f53146724f07. Gói này là bản sao nguồn để khởi tạo repo Git mới; không chứa thư mục .git, credential, cấu hình Sites hoặc quyền triển khai website cũ. Các thay đổi trong repo mới không tự cập nhật website cũ.
