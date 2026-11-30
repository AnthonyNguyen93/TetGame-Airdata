# Bàn giao DEV · Airdata Du xuân rinh lộc

- **Ngày bàn giao** · 30/11/2026, giờ Việt Nam
- **Bản giao diện đã đối chiếu** · `v11-game-panels`, commit ứng dụng `6d90e26`
- **Mã nguồn** · `AnthonyNguyen93/TetGame-Airdata`, nhánh `main`
- **Bản chơi thử** · [GitHub Pages](https://anthonynguyen93.github.io/TetGame-Airdata/?v=11)

## 1. Phạm vi bàn giao

Game Tết dành cho đại lý Airdata. Người chơi kiếm lượt, gieo xúc xắc quanh bản đồ 5 châu, sưu tầm bưu thiếp và mở quà. Bản này cung cấp giao diện và luật chạy được trong trình duyệt với dữ liệu mô phỏng. Luồng tài khoản, dữ liệu giao dịch thật và phát quà production thuộc giai đoạn tích hợp.

Tài liệu này mô tả bản hiện tại. Các tài liệu [concept v0.2](docs/concept-v0.2.md) và hướng dẫn prototype 12 điểm thuộc lịch sử thiết kế. Luật bản đồ, bưu thiếp và quà trong bản hiện tại được mô tả ở các mục dưới đây.

## 2. Luồng màn hình

| Khu vực | Nội dung và hành vi |
| --- | --- |
| Bàn chơi | Mở thẳng vào bản đồ 5 châu. Thanh trên có số lượt, châu hiện tại và nút Menu. Linh vật di chuyển trên ảnh bản đồ trong cùng một lớp tọa độ. |
| Bưu thiếp | Album chia theo châu. Mỗi nhóm hiển thị tiến độ đã mở, ảnh đại diện và các bưu thiếp đã có. Mở thẻ để xem ảnh và chia sẻ. |
| Xúc xắc | Hiện trạng thái rảnh, đang bay, hết lượt hoặc đã đủ 40 lần gieo trong ngày. Chặn bấm lặp trong lúc di chuyển. |
| Quà | Hiện kho báu và phần thưởng mốc đã nhận của bản thử. |
| Menu · Hành trình | Nhiệm vụ hằng ngày, quà vòng bay, lịch sử chơi và cách chơi. Có thanh tiến độ vòng. |
| Menu · Bản đồ | Thu nhỏ, phóng to, về vị trí linh vật và xem toàn bản đồ. |
| Menu · Cài đặt | Bật/tắt nhạc và âm thanh, rút ngắn hoạt ảnh, kho dữ liệu F1 thử và chơi lại có xác nhận. |
| Dấu tròn xanh | Bưu thiếp và Quà sáng khi có món chưa xem. Mở mục tương ứng đánh dấu đã xem. Trạng thái lưu qua tải lại. Xúc xắc sáng khi còn lượt được phép dùng trong ngày. |

Bố cục cần kiểm tra trên desktop và điện thoại dọc. Ba icon Bưu thiếp, Xúc xắc và Quà nhô lên mép dưới bản đồ. Giữ nền trời, máy bay, cánh hoa và hiệu ứng lấp lánh của bản đã duyệt. Hiệu ứng nền chạy trên màn rộng và dừng theo cài đặt giảm chuyển động của thiết bị.

## 3. Gameplay và bản đồ

1. Người chơi mới có **12 lượt thử**. Vị trí xuất phát là điểm **01 · Châu Á**, tiến độ bằng 0 vòng. Khi vừa vào game, album và quà trống.
2. Một lần gieo hợp lệ tốn **1 lượt**. Kết quả từ **1 đến 6** là số điểm phải đi. Đi lần lượt trên một tuyến kín.
3. Qua **22 → 01** cộng 1 vòng và tiếp tục đi đủ bước. Chỉ xử lý nội dung ở **điểm dừng cuối**. Ví dụ từ điểm 21 gieo 3 sẽ qua 22, 01 rồi dừng ở 02, cộng 1 vòng và mở tin vali tại 02.
4. Điểm châu mở một bưu thiếp ngẫu nhiên từ đúng châu. Ưu tiên thẻ chưa có. Khi đã mở đủ bộ của châu đó, có thể gặp lại một thẻ đã có và album vẫn giữ mỗi thẻ một bản.
5. Xem mô tả một ô từ bản đồ chỉ hiển thị thông tin. Nội dung thưởng được cấp khi gieo và dừng ở đó.
6. Tải lại khôi phục vị trí, lượt, vòng, album, quà, lịch sử và câu hỏi chưa trả lời. **Chơi lại từ đầu** đưa linh vật về điểm 01 và xóa album, quà, lịch sử của bản thử sau khi xác nhận. Số dư và hạn mức/nghiệp vụ đã ghi nhận trong ngày vẫn giữ.

### 3.1 Danh sách điểm theo thứ tự

Các số dưới đây là thứ tự 1-based người chơi thấy. Dữ liệu trong code bắt đầu từ phần tử 0. Cột Châu là nhãn vị trí hiện tại trên thanh đầu.

| Điểm | Châu | Loại điểm |
| --- | --- | --- |
| 01 | Châu Á | Bưu thiếp · xuất phát và hoàn thành vòng |
| 02 | Châu Á | Vali |
| 03 | Châu Á | Kho báu |
| 04 | Châu Âu | Điểm thường |
| 05 | Châu Âu | Bưu thiếp |
| 06 | Châu Âu | Dấu hỏi |
| 07 | Châu Âu | Vali |
| 08 | Châu Mỹ | Điểm thường |
| 09 | Châu Mỹ | Điểm thường |
| 10 | Châu Mỹ | Bưu thiếp |
| 11 | Châu Mỹ | Vali |
| 12 | Châu Mỹ | Kho báu |
| 13 | Châu Phi | Dấu hỏi |
| 14 | Châu Phi | Điểm thường |
| 15 | Châu Phi | Bưu thiếp |
| 16 | Châu Phi | Dấu hỏi |
| 17 | Châu Phi | Vali |
| 18 | Châu Đại Dương | Kho báu |
| 19 | Châu Đại Dương | Bưu thiếp |
| 20 | Châu Đại Dương | Vali |
| 21 | Châu Á | Điểm thường |
| 22 | Châu Á | Điểm thường |

Tổng cộng **22 điểm** gồm **11 điểm thường** (5 điểm bưu thiếp và 6 điểm chỉ dừng), **3 kho báu, 3 dấu hỏi và 5 vali**. Quy tắc và tọa độ nằm trong [board-data.js](dist/board-data.js).

### 3.2 Nội dung ô đặc biệt

| Ô | Quy tắc |
| --- | --- |
| Kho báu | Nhận ngay một phần quà ngẫu nhiên theo mục 5. Quà được ghi vào kho quà tại thời điểm dừng. |
| Dấu hỏi | Lấy ngẫu nhiên từ 1 đến 5 câu trong kho câu hỏi F1 thử, tùy số câu đang có. Một phiên lấy các câu khác nhau. Mỗi câu đúng cộng tối đa 1 lượt nếu còn hạn mức. Câu sai vẫn chuyển tiếp. Người chơi có thể bỏ qua cả phiên hoặc các câu còn lại. Nếu kho trống, game thông báo ô chưa có câu hỏi. |
| Vali | Hiện một tin ngẫu nhiên **Bạn có biết?** từ kho F1 thử. Nếu kho trống, hiển thị trạng thái chưa có tin. |
| Điểm thường | Cập nhật vị trí và báo đã đến điểm. |
| Điểm châu | Mở thẻ quốc gia trong bộ của châu đó. Bộ ảnh hiện có 86 bưu thiếp và 5 ảnh đại diện châu lục. |

## 4. Cách tính lượt và hạn mức

Mọi hạn mức ngày tính theo giờ Việt Nam, `Asia/Ho_Chi_Minh` (UTC+7). **Số lượt còn trong ví**, **lượt thưởng nhận trong ngày** và **số lần đã gieo trong ngày** là ba chỉ số riêng. Số dư còn lại có thể dùng ngày sau trong bản thử, theo hạn mức của ngày sử dụng.

### 4.1 Nguồn cộng lượt

| Nguồn | Lượt cộng trước khi áp trần | Trùng lặp và điều kiện |
| --- | ---: | --- |
| Điểm danh | +5 | Một lần mỗi ngày Việt Nam. |
| Chia sẻ game hoặc bưu thiếp | +2/lần | Tối đa +4 lượt/ngày cho cả hai loại. Ở bản thử, hoàn tất Web Share được ghi nhận mô phỏng. Khi chỉ hỗ trợ sao chép link, bản thử có nút ghi nhận chia sẻ riêng trong Nhiệm vụ. |
| Giao dịch shop **Đã bán** | +1 | Một lần theo mã giao dịch. |
| Tạo thẻ thành công | +1 | Một lần theo mã thẻ. |
| Vé đầu tiên của mỗi F3 mới | +1 | Một lần theo mã F3, khi hệ thống xác nhận đó là lần xuất vé đầu tiên đủ điều kiện. |
| Bậc doanh số kỳ quét | +1 / +2 / +3 | Một đại lý nhận đúng một bậc cao nhất tương ứng với tổng tiền vé ngày trước. |
| Tổng tiền vé đã xuất | +1 cho mỗi 2.000.000 đồng đủ | Lấy phần nguyên, tối đa +20 từ nguồn này. Sử dụng cùng tổng tiền của kỳ quét. |
| Trả lời đúng câu hỏi | +1/câu | Tối đa +15 từ câu đúng trong ngày. |
| Kho báu trúng lượt xúc xắc | +1 | Tính vào trần tổng lượt thưởng. Khi đã chạm trần, kho báu chọn phần quà khác. |
| Thanh toán khách sạn | Chưa có mức cộng | Có thể ghi nhận sau khi kết nối nguồn thanh toán có mã booking và trạng thái thanh toán thành công. |

### 4.2 Kỳ quét tổng tiền vé

Kỳ quét bắt đầu **02:00 hằng ngày giờ Việt Nam**, lấy tổng số tiền vé xuất thuộc **ngày lịch liền trước**, tính theo đồng Việt Nam. Một kỳ chỉ ghi nhận một lần cho mỗi đại lý.

| Tổng tiền vé ngày trước | Thưởng theo bậc |
| ---: | ---: |
| Dưới 20.000.000 đồng | 0 |
| Từ 20.000.000 đến dưới 50.000.000 đồng | +1 |
| Từ 50.000.000 đến dưới 200.000.000 đồng | +2 |
| Từ 200.000.000 đồng trở lên | +3 |

Quy tắc đang chạy cộng hai thành phần: **bậc doanh số + số lượt theo từng 2 triệu đồng**, sau đó áp trần ngày. Ví dụ với 50.000.000 đồng, tính 2 lượt theo bậc và 20 lượt theo tiền vé, tổng **22 lượt trước trần**. Lượt được ghi nhận vào ngày chạy kỳ quét.

Trong bản thử, DEV nhập tổng tiền ở **Menu → Nhiệm vụ hằng ngày → Dữ liệu giao dịch mô phỏng**. Trang kiểm tra kỳ đến hạn khi mở, lấy lại focus và khoảng mỗi 30 giây khi còn chạy. Dữ liệu cũ hơn kỳ có thể xử lý hiện tại bị từ chối trong giao diện. Production cần lịch chạy phía máy chủ với quy trình bù kỳ lỗi do Airdata chốt.

### 4.3 Áp trần ngày

| Nhóm | Mức tối đa |
| --- | ---: |
| Tổng thưởng nhóm nhiệm vụ, gồm hai thành phần doanh số | +30 lượt/ngày |
| Tổng thưởng từ câu đúng | +15 lượt/ngày |
| Tổng thưởng từ mọi nguồn, kể cả kho báu | **+40 lượt/ngày** |
| Số lần gieo | **40 lần/ngày** |

Mỗi lần cộng lấy mức còn lại nhỏ nhất theo các trần áp dụng. Khi đã nhận 30 lượt nhiệm vụ, ngày đó còn tối đa 10 lượt thưởng từ các nguồn khác. Khoản vượt trần không được dồn sang ngày sau.

## 5. Quà và điều kiện nhận

| Nhóm | Phần quà | Cách nhận |
| --- | --- | --- |
| Kho báu | Bao lì xì, câu đối Tết, lời chúc Tết hoặc +1 lượt xúc xắc | Tự nhận khi dừng tại một trong ba ô kho báu. Câu đối và lời chúc hiển thị nội dung kèm quà. +1 lượt cộng ngay vào số dư. |
| Mốc 2 vòng | Voucher mô phỏng 30.000 đồng | Mở **Menu → Quà vòng bay**, chọn Nhận quà khi đủ vòng. |
| Mốc 5 vòng | Voucher mô phỏng 50.000 đồng | Nhận thủ công khi đủ vòng. |
| Mốc 10 vòng | Thú bông linh vật mô phỏng | Nhận thủ công khi đủ vòng. |
| Bưu thiếp | Nội dung sưu tầm theo châu và quốc gia | Mở khi dừng tại điểm châu. Album hiện tại dùng thẻ hoàn chỉnh. |

Mốc vòng nhận một lần mỗi tiến trình bản thử. Quà trong bản bàn giao mang nhãn mô phỏng. Giá trị voucher, hiện vật, số lượng, xác suất kho báu và chính sách đổi quà của chương trình thật cần được chủ chương trình xác nhận trước khi tích hợp.

## 6. Dữ liệu và cấu trúc code

| Vị trí | Trách nhiệm |
| --- | --- |
| [dist/index.html](dist/index.html) | Màn bàn chơi, ba nút chính, Menu và khung dialog. Thẻ meta `airdata-build` dùng nhận diện bản triển khai. |
| [dist/board-data.js](dist/board-data.js) | Tuyến 22 điểm, tọa độ bản đồ, danh mục bưu thiếp, ảnh đại diện châu và dữ liệu F1 mẫu. |
| [dist/engine.js](dist/engine.js) | Lưu cấu trúc tiến trình, gieo và xử lý ô, giới hạn, điểm danh, sự kiện, doanh số, câu trả lời và quà vòng. Có thể `require()` trực tiếp trong Node.js. |
| [dist/app.js](dist/app.js) | Camera, di chuyển, modal, chấm thông báo, nhập dữ liệu thử, lịch quét thử và lưu trình duyệt. |
| [dist/app.css](dist/app.css), [dist/board.css](dist/board.css), [dist/panels.css](dist/panels.css) | Kiểu dùng chung, bàn chơi và giao diện Menu/popup. |
| [dist/audio.js](dist/audio.js), [dist/ambient.js](dist/ambient.js), [dist/icons.js](dist/icons.js) | Âm thanh, hiệu ứng nền và danh mục icon. |
| [dist/assets](dist/assets) | Ảnh map, mascot, nền trời, sprite icon, nhạc, font, bưu thiếp và ảnh đại diện châu. Bộ ảnh đang dùng ở `postcards-v10/`. |
| [netlify.toml](netlify.toml) | Cấu hình thư mục phục vụ tĩnh `dist`. |

Map là ảnh dọc **1024 × 1536**. Tọa độ các điểm và điểm gấp của đường bay khớp hệ tọa độ này. Khi thay bản đồ hoặc thay điểm, DEV cần chỉnh dữ liệu tuyến, rà vòng 22 → 01, kiểm tra vị trí bấm, mascot và tốc độ ở desktop lẫn mobile. ID bưu thiếp phải ổn định vì được lưu trong tiến trình và dùng trong link chia sẻ `#postcard=<id>`.

### 6.1 Kho F1 thử

Mở **Menu → Cài đặt → Kho dữ liệu F1 thử**. Nhập đối tượng JSON có `questions` và `tips`. Mỗi danh sách nhận tối đa 500 mục. Một câu có 2–6 lựa chọn, `answer` là chỉ số bắt đầu từ 0.

```json
{
  "questions": [
    {
      "prompt": "Nhật Bản thuộc châu lục nào?",
      "options": ["Châu Mỹ", "Châu Á", "Châu Âu"],
      "answer": 1
    }
  ],
  "tips": ["Nước biển mặn vì chứa nhiều muối hòa tan."]
}
```

### 6.2 Lưu và tương thích tiến trình

| Khóa `localStorage` | Dữ liệu |
| --- | --- |
| `bgt-tet-demo-v1` | Tiến trình schema v2, số dư, bộ đếm ngày, sự kiện đã ghi nhận, bộ sưu tập, quà, trạng thái chấm xanh và phiên câu hỏi đang mở. |
| `airdata-demo-f1` | Kho câu hỏi và tin tức thử của trình duyệt. |
| `airdata-demo-revenue` | Tổng tiền vé mô phỏng theo ngày. |

Tiến trình prototype schema v1 được quy đổi từ vòng 12 điểm sang vòng 22 điểm theo tỷ lệ, giữ số dư, số vòng, quà đã có và lịch sử. Bộ mảnh cũ được lưu dạng dữ liệu lịch sử. Bưu thiếp hiện tại dùng danh sách thẻ riêng. Dữ liệu trình duyệt gắn với trình duyệt và tên miền, vì vậy việc clone repo sang máy khác chỉ đồng bộ **mã và tài nguyên**.

## 7. Phần DEV cần tích hợp trước production

Đây là phạm vi cần thống nhất với Airdata. Bản web tĩnh hiện chỉ mô phỏng các nghiệp vụ này.

| Hạng mục | Điều kiện bàn giao tích hợp |
| --- | --- |
| Danh tính và phân quyền | Liên kết phiên chơi với ID đại lý thật. Tách quyền người chơi và quản trị F1. Kiểm tra quyền phía server. |
| Ví lượt và gieo | Server lưu số dư, hạn mức, vị trí, lượt đã gieo và kết quả mỗi lượt. Trừ lượt, cập nhật vị trí và cấp phần thưởng trong cùng giao dịch. Dùng mã yêu cầu để một lần bấm được retry an toàn. |
| Giao dịch nghiệp vụ | Nguồn Airdata xác nhận trạng thái cuối cho vé, shop, thẻ, F3 và nếu triển khai thì Hotel. Dùng cặp nguồn và ID sự kiện ổn định để chống ghi nhận lặp. |
| Quét 02:00 | Job server theo UTC+7 tổng hợp tiền vé theo đại lý và ngày. Ghi trạng thái kỳ, tổng tiền, bậc, lượt tính được và lượt thực cấp. Có log, cảnh báo và chạy lại an toàn. |
| Câu hỏi và tin tức | Kho có CRUD và quyền duyệt nội dung F1. Server làm trọng tài đáp án và ghi nhận tối đa một lần cho mỗi câu của mỗi phiên. |
| Chia sẻ | Product và DEV cần thống nhất tín hiệu được chấp nhận để cộng lượt. Kết quả mở bảng chia sẻ hoặc sao chép link chỉ là tín hiệu giao diện. |
| Quà | Chốt danh mục, tồn kho, xác suất, hạn dùng, quy trình giao nhận và trạng thái đổi. Tách danh mục mô phỏng khỏi phần thưởng thật. |
| Báo lỗi và đối soát | Theo dõi sự kiện lỗi, trùng và lượt đã cấp. Cho phép vận hành truy lại theo ngày, đại lý và mã giao dịch. |

Trước khi đưa ra chính thức, chủ chương trình cần chốt giá trị quà thật, tiêu chí F3 mới hợp lệ, xử lý vé hủy/hoàn, cách bù kỳ quét bị lỡ, chính sách dữ liệu và mức thưởng Hotel nếu có.

## 8. Quy trình tiếp nhận, sửa và kiểm thử

### 8.1 Mở dự án trên máy khác

```sh
git clone https://github.com/AnthonyNguyen93/TetGame-Airdata.git
cd TetGame-Airdata
git switch main
git pull --ff-only
python -m http.server 5173 --directory dist
```

Mở `http://localhost:5173/`. Dùng `python3` nếu máy đặt tên lệnh như vậy. Repo gồm đầy đủ mã và tài nguyên dùng cho bản thử và không có bước build. Khi làm cùng nhiều DEV, tạo nhánh cho mỗi thay đổi, kiểm thử và mở pull request về `main`. Ghi trong PR luật nào thay đổi, các ca đã kiểm tra và ảnh màn hình nếu cập nhật UI.

### 8.2 Checklist nghiệm thu

| Phần | Kết quả cần thấy |
| --- | --- |
| Cài đặt sạch | Clone mới chạy được từ `dist`. Kiểm tra Console và Network, đặc biệt ảnh map, icon, font, âm thanh và album. |
| Bố cục | Desktop và mobile dọc, gồm chiều rộng 320 px. Bản đồ fit, icon nhô lên bản đồ, Menu/popup cuộn được, focus bàn phím rõ. |
| Gieo và vòng | Tài khoản mới có 12 lượt thử. Bấm một lần chỉ trừ 1 lượt. Qua 22 → 01 đúng vòng, đi hết bước và chỉ xử lý ô đích. |
| Bưu thiếp | Dừng đúng châu mở thẻ thuộc châu đó. Album ưu tiên thẻ chưa có. Dấu xanh còn khi tải lại và tắt sau khi mở album. |
| Quà | Kho báu phát ngay. Vòng đủ mốc cho nhận một lần. Dấu xanh tắt khi mở kho quà. Nếu chạm trần lượt, kho báu vẫn có thể phát quà khác. |
| Câu hỏi và vali | Thử câu đúng, sai, bỏ hết, trả lời một phần rồi bỏ, tải lại giữa phiên, kho trống, và thay nội dung từ JSON. |
| Lượt và ngày | Kiểm tra điểm danh một lần, chia sẻ tối đa +4, mã giao dịch gửi lặp, điều kiện F3, các biên dưới/đúng 20–50–200 triệu và ngay trước/đúng 02:00 VN. |
| Hạn mức | Kiểm tra độc lập trần 30, 15 và 40. Còn số dư nhưng đã gieo 40 lần trong ngày thì nút gieo bị khóa và tắt dấu xanh. |
| Lưu và chơi lại | Tải lại giữ tiến trình. Chơi lại đưa về 01 và giữ số dư, lượt đã gieo và các mốc chống ghi nhận trùng trong ngày. |
| Bản online | Mở link từ trình duyệt khách. Xác nhận đúng thẻ `airdata-build`, asset và các luồng đã sửa. |

Bản giao diện v11 đã được kiểm tra trên Chromium desktop, iPhone giả lập và chiều rộng 320 px, gồm luồng chính và dấu báo. DEV cần chạy lại checklist khi thay đổi luật. Kiểm thử trên thiết bị thật và nghiệm thu với hệ thống Airdata thật vẫn thuộc bước tích hợp.

## 9. Phát hành và bàn giao cho người nhận

### 9.1 GitHub Pages

Nhánh `main` giữ mã nguồn. GitHub Pages phục vụ nội dung tĩnh từ gốc của nhánh `gh-pages`. Hiện quy trình xuất bản sao từ `main` sang `gh-pages` do người phát hành chạy sau khi duyệt. Một lần push chỉ sửa tài liệu bàn giao trên `main` không cần dựng lại trang chơi.

Với phiên bản đã nghiệm thu, người có quyền phát hành chạy từ repo:

```sh
git fetch origin refs/heads/main:refs/remotes/origin/main refs/heads/gh-pages:refs/remotes/origin/gh-pages
source_commit=$(git rev-parse origin/main)
pages_commit=$(git commit-tree "${source_commit}:dist" -p origin/gh-pages -m "Publish Airdata from ${source_commit}")
git push origin "${pages_commit}:refs/heads/gh-pages"
```

Đợi lần chạy **pages-build-deployment** thành công và kiểm tra link chơi. Nếu push báo nhánh phát hành đã tiến, fetch lại, rà commit đang chạy rồi thử lại. Quy trình giữ lịch sử nhánh. Khi cần quay lui, tạo PR hoặc commit hoàn tác trên `main`, nghiệm thu lại và triển khai theo quy trình trên.

Site Netlify cũ từng được đưa lên bằng Netlify Drop và đang phục vụ bản `v9-png-icons` tại thời điểm bàn giao. Để dùng Netlify cho một quy trình tự động, chủ site cần liên kết đúng repo, chọn `main`, để trống build command, chọn thư mục `dist` rồi kiểm tra bản phát hành. Bản dùng để nghiệm thu trong tài liệu này nằm trên GitHub Pages.

### 9.2 Trình tự bàn giao

1. **Người bàn giao** gửi link repo, commit, link chơi và tài liệu này. Chỉ rõ các phần mô phỏng và các quyết định production đang chờ.
2. **DEV nhận bàn giao** clone từ `main`, chạy trang và kiểm lại mục 8.2. Ghi phiên bản trình duyệt, kích thước màn hình và kết quả mỗi ca. Mở issue cho chênh lệch giữa tài liệu và code.
3. **Product và DEV** rà luật cộng lượt, phần quà, dữ liệu nguồn và các quyết định ở mục 7. Thay đổi nghiệp vụ được cập nhật cùng tài liệu và kiểm thử trong PR tương ứng.
4. **Người phát hành** lưu commit nguồn, commit phát hành, link chơi và kết quả kiểm thử. Bản production chỉ được chốt sau khi tích hợp dữ liệu thật, kiểm tra đối soát và có xác nhận của chủ chương trình.
