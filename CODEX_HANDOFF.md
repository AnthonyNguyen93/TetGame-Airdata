# Bàn giao sang Codex

## Người phụ trách và mục tiêu

Người dùng là UI/UX designer. Mục tiêu tiếp theo là làm giao diện thật sự giống game casual 2D/2.5D, với nút, khung, icon và hiệu ứng đồng bộ; bản hiện tại còn giống trang web có map ở trong. Đây là yêu cầu mới nhất, chưa được triển khai. Không dựng lại project từ đầu.

## Hướng hình ảnh đã chọn

- Khối mềm, bo tròn kiểu đồ chơi, đồng bộ với mascot thú bông trắng, mũ máy bay xanh, đồ Tết đỏ–vàng, cưỡi dê trắng sừng vàng.
- Đảo mây có sân bay nhỏ, một landmark chính và bảng tên dễ đọc, các đảo tách rõ.
- Đường bay ngoằn nghèo nhưng phải là một vòng khép kín duy nhất, không nhánh rẽ/giao cắt.
- Nền trời xanh, mây không lặp dày; hoa đào, đèn lồng, nét gió, cánh hoa, điểm sáng vàng và la bàn mờ.
- Mascot đứng riêng trên đường phía dưới sân bay 01, không nằm trên cổng hoặc gắn vào sân bay.
- Giữ đúng 12 điểm; từng có phiên bản 40 điểm nhưng đã bỏ. Không quay lại cấu trúc 40 điểm.
- Giữ phong cách map hiện tại. Có thể giảm chi tiết hoặc độ tương phản cho dễ đọc, không tự đổi sang pixel art hoặc phong cách khác.

## Quy tắc gameplay

1. 12 điểm gồm 01 Hà Nội, 02 Đà Nẵng, 03 TP. HCM, 04 Bangkok, 05 Singapore, 06 Nhật Bản, 07 Dubai, 08 Pháp, 09 Ý, 10 Anh, 11 Úc, 12 Mỹ.
2. Bắt đầu tại 01, số bước bằng 0. Tuyến 01 → 02 → … → 12 → cùng điểm 01.
3. Mỗi nút xúc xắc là một điểm đến tiếp theo. Từ 01 ra 4 đến 05.
4. Mỗi 12 bước là một vòng. Đi ngang cổng vẫn cộng vòng; bước dư tiếp tục. Từ 11 ra 4: 12 → 01 → 02 → 03, cộng 1 vòng, nhận mảnh tại 03.
5. Chỉ điểm dừng cuối lượt phát mảnh. Nếu dừng tại 01 thì vừa cộng vòng vừa nhận mảnh. Lúc mới vào chưa phát mảnh.
6. Có mảnh trùng và lưu số lượng. Đủ các loại trong bộ thì đổi quà; mỗi lần trừ một mảnh mỗi loại, giữ phần dư. Đổi cùng bộ được nhiều lần.
7. Bản demo có 4 bộ, quà giả lập 10k/20k/30k/50k, mốc vòng giả lập 2/5/10. Đây là cấu hình minh họa, không phải thể lệ đã duyệt.
8. Lượt ban đầu 12 là tiện ích test; booking thử cộng 2. Ngưỡng booking cao được 5 lượt, refund và leaderboard doanh số thật chưa tích hợp.

## Đã có trong code

Đổ xúc xắc và hoạt ảnh di chuyển theo đường cong, kéo/zoom map, camera theo mascot, popup mảnh, album ghép ảnh, đổi voucher mô phỏng, mốc vòng, lịch sử, cộng booking thử, công cụ test và reset có xác nhận. Tiến trình lưu localStorage.

Engine đã được kiểm tra chuyển điểm, qua vòng, dừng tại xuất phát, mảnh trùng, trừ mảnh khi đổi bộ, nhận mốc một lần và từ chối dữ liệu lượt không hợp lệ. Trên desktop đã kiểm tra trực tiếp đổ/nhận mảnh và đổi bộ có trừ mảnh. Bố cục responsive đã viết nhưng chưa hoàn tất kiểm thử mobile dọc trên thiết bị thật.

## Hạn chế của bản hiện tại

- Giao diện điều khiển là HTML/CSS dạng website, chưa có bộ assets UI game.
- Nền map là một ảnh phẳng, chữ sân bay hiện nằm trong ảnh; hotspot, tuyến và mascot là lớp riêng. Nếu cần đổi nhãn, phóng to chất lượng cao hoặc tách thêm cảnh, phải chuẩn bị lại asset phù hợp.
- Tuyến animation là đường cong tọa độ khai báo trong app.js; cần rà lại độ khớp mặt đường và điểm đứng, nhất là mobile.
- Hình trong các bộ ghép đang tái sử dụng map và mascot để mô phỏng, chưa có 4 bưu thiếp hoàn chỉnh riêng.
- Chưa có bộ ảnh/sprite các trạng thái mascot. Animation hiện là chuyển vị trí, nhún và hiệu ứng CSS.
- Chưa có backend, đồng bộ tài khoản, xác thực lượt, quà thật, leaderboard thật hoặc kết nối booking. Logic trong trình duyệt có thể sửa, chỉ dành cho prototype.
- Thử nhanh trong Cách chơi có thể thêm lượt, cho đủ bộ, chuyển đến trước cổng hoặc chọn kết quả xúc xắc. Không dùng các tiện ích này khi tích hợp production.

## Công việc tiếp theo

Chạy bản hiện tại, rồi đổi giao diện thành game casual đồng bộ với map. Nút nổi có trạng thái nhấn, khung thông tin và album riêng, khay xúc xắc, popup thưởng, icon game và chuyển động phản hồi. Giữ chữ là text thật khi khả thi, trạng thái disabled/focus rõ, tối ưu desktop và mobile dọc. Không chỉ tăng bo góc hoặc thêm emoji rồi coi là đã làm asset game.

Ưu tiên bộ asset có thể tái dùng: nút chính/phụ/đóng, trạng thái bình thường/nhấn/khóa; khung panel/dialog; badge lượt/vòng; tab album/quà/cách chơi; icon vé/mảnh/quà và khay xúc xắc. Nếu môi trường có công cụ tạo ảnh, tạo asset riêng để tích hợp; nếu không, báo phần asset còn thiếu và hoàn thiện phần code có thể làm.

Sau khi sửa, kiểm tra đổ một lần chỉ trừ một lượt, mascot không che tên, qua 12 → 01 tính đúng vòng, chỉ điểm dừng nhận mảnh, đổi bộ giữ mảnh dư, mốc không nhận lặp, reload giữ tiến trình và mobile dọc không tràn ngang. Nêu rõ kiểm tra nào chưa thực hiện được.
