> Prompt lịch sử của prototype 12 điểm. Khi tiếp quản bản hiện tại, làm theo [tài liệu bàn giao DEV](CODEX_HANDOFF.md).

Tiếp quản project game Tết Bảo Gia Trần cho đại lý vé máy bay F2 trong repo này. Tôi là UI/UX designer. Hãy đọc AGENTS.md, README.md, CODEX_HANDOFF.md, docs/concept-v0.2.md và xem ảnh map, mascot trước khi sửa.

Đây là prototype đã chạy được. Hãy chạy bản hiện tại trước, phát triển tiếp trên code có sẵn. Mục tiêu lần này là làm giao diện thật sự giống game casual 2D/2.5D đồng bộ với map và mascot Tết: nút khối nổi có trạng thái nhấn, khung và bảng điều khiển mang phong cách game, khay xúc xắc, tab/icon, khung album, popup nhận mảnh và đổi thưởng, hiệu ứng phản hồi và âm thanh có thể tắt. Không chỉ thêm emoji hoặc tăng bo góc. Dùng asset đồ họa phù hợp, tách text và vùng bấm để vẫn dễ đọc và thao tác; tạo asset riêng nếu môi trường có công cụ tạo ảnh.

Giữ đúng 12 điểm, đường ngoằn nghèo khép kín 01 → … → 12 → 01. Hà Nội 01 vừa xuất phát vừa hoàn thành vòng. Mascot là lớp di chuyển riêng trên mặt đường phía dưới sân bay, không gắn vào cổng. Mỗi nút đi một điểm, chỉ điểm dừng phát mảnh, đi qua 01 vẫn cộng vòng và đi tiếp bước dư. Giữ cơ chế mảnh trùng, ghép bộ, đổi nhiều lần và quà mốc; chưa tự thay luật hoặc mức thưởng. Tất cả booking, lượt cấp thử, voucher và quà vẫn là mô phỏng.

Tối ưu desktop và mobile dọc, cùng một map với camera theo mascot; không bắt xoay ngang điện thoại. Giữ đặc điểm mascot trắng, mũ máy bay xanh, đồ Tết đỏ–vàng và dê trắng sừng vàng. Ưu tiên hình ảnh đã có, không đổi art direction hoặc framework nếu không có lý do cụ thể.

Hãy thực hiện, chạy thử và kiểm tra chuyển vòng, trừ lượt, nhận/đổi mảnh, mốc chỉ nhận một lần, reload giữ tiến trình, các trạng thái nút và bố cục mobile. Báo rõ phần nào đã kiểm tra, phần nào còn thiếu asset hoặc công cụ. Cuối lượt cho tôi xem kết quả chạy local/preview và tóm tắt các thay đổi. Chưa triển khai lên hosting hoặc nối hệ thống công ty trong yêu cầu này.
