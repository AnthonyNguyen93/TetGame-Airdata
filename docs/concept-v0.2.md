# HÀNH TRÌNH DU XUÂN CÙNG BẢO GIA TRẦN

**Game Concept v0.2 · Bản định hướng để trao đổi nội bộ**  
**Ngày cập nhật:** 01/10/2026  
**Thay đổi v0.2:** đồng bộ map 12 điểm, vòng kín ngoằn nghèo, mascot trên đường và nền Tết mới; sửa ví dụ, phân bổ bộ ảnh và nhịp vòng. Các quy tắc kinh doanh chưa duyệt vẫn là giả định.  
**Đối tượng đọc:** Design, Product, Kinh doanh, Vận hành và Dev.

> Tài liệu giúp cả nhóm hình dung cùng một trò chơi và làm cơ sở thiết kế, thảo luận tính khả thi. Đây là bản concept có thể sửa nhiều lần. Các con số đề xuất dùng để dựng kịch bản và prototype; chưa phải thể lệ công bố hoặc đặc tả triển khai cuối cùng.

## 1. Ý tưởng trong một phút

F2 xuất booking thành công trên hệ thống để nhận lượt đổ xúc xắc. Mỗi lần đổ, linh vật Bảo Gia Trần di chuyển trên một đường bay trên mây gồm 12 điểm đến gắn với sân bay. Số nút xúc xắc chính là số điểm đến di chuyển. Dừng ở sân bay nào, người chơi nhận một mảnh ảnh theo nhóm phần thưởng của sân bay đó.

Mảnh ảnh được ghép thành các bưu thiếp du xuân. Thu đủ các mảnh khác nhau của một bưu thiếp thì đổi được quà tương ứng; người chơi có thể tiếp tục sưu tập để đổi lại nhiều lần. Đồng thời, đi đủ vòng quanh bản đồ sẽ mở các mốc quà lớn hơn. Bảng xếp hạng tạo động lực thi đua giữa các F2 trong suốt chương trình.

**Thông điệp làm việc:** “Xuất vé đón xuân — Bay xa rinh quà”. Tên game và thông điệp đều là đề xuất, chưa khóa nội dung truyền thông.

**Mục tiêu chính:** khuyến khích F2 xuất nhiều booking hợp lệ hơn trên hệ thống.

**Ba động lực dành cho người chơi:**

- Ngắn hạn: mỗi lần đổ đều có mảnh ảnh để nhận.
- Trung hạn: hoàn thiện bưu thiếp, đổi voucher và tiếp tục sưu tập.
- Dài hạn: tích lũy vòng bay nhận quà lớn, theo dõi thứ hạng của mình.

## 2. Những gì đã có định hướng và những gì đang giả định

“Đã có định hướng” là nội dung người đề xuất đã nêu; vẫn có thể điều chỉnh trong các phiên bản sau. “Đề xuất v0.2” là lựa chọn tạm để cả nhóm có một phương án cụ thể để xem xét.

| Hạng mục | Phương án của bản concept | Trạng thái |
|---|---|---|
| Người tham gia | F2 đang xuất vé trên hệ thống công ty | Đã có định hướng |
| Đơn vị sở hữu tiến trình | Một mã đại lý F2 có một tiến trình chung; nhân viên dùng cùng tiến trình theo quyền tài khoản | Đề xuất v0.2; cần đối chiếu cấu trúc tài khoản thực tế |
| Nhận lượt | Booking xuất thành công được 2 lượt; booking thuộc nhóm giá trị cao được tổng cộng 5 lượt, không phải 2 + 5 | Mức tạm tính; tiêu chí do công ty duyệt |
| Tích lượt | Được tích lũy trong chương trình, không giới hạn lượt chơi mỗi ngày | Đã có định hướng |
| Bản đồ | Một đường bay ngoằn nghèo khép kín gồm 12 điểm; điểm 01 Hà Nội vừa là xuất phát vừa hoàn thành vòng | Đã có định hướng |
| Di chuyển | Xúc xắc 1–6; một nút tương ứng một điểm đến; không có ô nhỏ trung gian | Đã có định hướng |
| Thưởng tại điểm đến | Chỉ nhận ở điểm dừng, không nhận tại các điểm đi ngang | Đã có định hướng |
| Phát mảnh | Mỗi sân bay gắn một bộ ảnh; random một mảnh thuộc bộ đó khi dừng | Đề xuất v0.2 |
| Mảnh trùng | Có trùng; lưu số lượng để dùng cho những lần ghép sau | Có trùng đã định hướng; cách lưu là đề xuất |
| Đổi quà | Đủ các mảnh của bộ thì đổi quà cố định, có thể đổi nhiều lần | Đã có định hướng |
| Quà vòng bay | Tạm giữ 2, 5, 10 vòng để minh họa prototype; mỗi mốc nhận một lần | Cần cân lại vì map đã giảm từ 40 xuống 12 điểm; chưa chốt mức quà/mốc |
| Bảng xếp hạng | Xếp theo số booking hợp lệ trong chương trình | Có bảng xếp hạng đã định hướng; tiêu chí là đề xuất |
| Thời gian | Từ đầu tháng 12 dương lịch đến hết tháng 1 âm lịch kế tiếp | Đã có định hướng; tạm hiểu mùa Tết 2026–2027, cần xác nhận ngày giờ |

## 3. Hành trình chơi và một kịch bản mẫu

### 3.1. Luồng chính

1. F2 xuất booking thành công; hệ thống ghi nhận lượt được cộng.
2. Người chơi mở game từ hệ thống bán vé, thấy số lượt hiện có và vị trí linh vật.
3. Nhấn **“Đổ xúc xắc”**; hệ thống sử dụng một lượt và trả kết quả 1–6.
4. Linh vật di chuyển đúng số điểm đến tương ứng.
5. Điểm dừng phát một mảnh ảnh; giao diện cho biết mảnh mới hay mảnh đã có.
6. Nếu đủ một bộ, hiển thị **“Đủ bộ — Đổi quà”**. Người chơi có thể đổi ngay hoặc để sau.
7. Nếu vừa hoàn thành vòng và đạt mốc, thông báo thêm quà vòng bay.
8. Người chơi tiếp tục đổ hoặc quay lại công việc xuất vé.

Hai nhánh tiến trình diễn ra đồng thời: **sưu tập bưu thiếp** và **tích lũy vòng bay**. Đổi một bộ ảnh không làm mất số vòng đã đi.

### 3.2. Ví dụ để hình dung trải nghiệm

Giả sử F2 An Bình chưa có lượt, vừa xuất một booking thông thường:

| Cảnh | Điều xảy ra | Điều người chơi thấy |
|---|---|---|
| 1. Nhận lượt | Booking được ghi nhận, cộng 2 lượt | “Bạn vừa nhận 2 lượt bay” và nút mở game |
| 2. Vào bản đồ | Linh vật ở điểm xuất phát, có 2 lượt | Nút đổ nổi bật; album và mốc vòng bay ở gần |
| 3. Đổ lần đầu | Từ điểm 01, ra 4, đến điểm 05 Singapore; còn 1 lượt | Đi qua 02 → 03 → 04 rồi dừng tại 05 |
| 4. Nhận mảnh | Điểm 05 phát một mảnh của bộ Du xuân Việt Nam theo cấu hình tạm | Mảnh bay vào album; tiến độ bộ là 1/6 |
| 5. Đổ lần hai | Từ 05, ra 3, đến điểm 08 Pháp; còn 0 lượt | Đi qua 06 → 07 rồi nhận mảnh tại 08 |
| 6. Tiếp tục sau | Xuất thêm booking trong những ngày tiếp theo | Lượt mới được cộng, vị trí và album được giữ |
| 7. Hoàn thành bộ | Đã có đủ A, B, C, D | Ảnh hoàn thiện, nút đổi voucher 10.000đ |
| 8. Đổi quà | Trừ một mảnh mỗi loại; tạo một lượt đổi thành công | Voucher xuất hiện trong Quà của tôi |
| 9. Đạt mốc vòng | Tổng hành trình đạt hoặc vượt 24 bước di chuyển | Hoàn thành 2 vòng; mở quà nếu cấu hình mốc 2 vòng được áp dụng |

Tên đại lý, kết quả xúc xắc và phần thưởng trong kịch bản chỉ để minh họa, không phải kết quả được đảm bảo cho người chơi.

## 4. Bản đồ và luật di chuyển

### 4.1. Cấu trúc và hướng đã thống nhất

- Map hiện tại gồm **12 điểm**, tính cả điểm 01 xuất phát; không có điểm xuất phát thứ 13.
- Một đường bay duy nhất uốn vào–ra, ngoằn nghèo, nối thành vòng kín; không có ngã rẽ, giao cắt hoặc đường tắt.
- Điểm **01 Hà Nội** vừa là nơi bắt đầu vừa là checkpoint hoàn thành vòng. Chỉ xuất hiện một lần trên map, có cổng “XUẤT PHÁT / VỀ ĐÍCH”.
- Trình tự: **01 → 02 → … → 12 → 01**. Đây là sơ đồ trò chơi, không mô phỏng vị trí địa lý hoặc đường bay thực tế.
- Các đảo sân bay, landmark và bảng tên tách rõ, có khoảng trống; không xếp các cụm cảnh dính nhau. Không thêm ô bước trung gian.
- Linh vật là nhân vật di chuyển riêng, đứng trên mặt đường phía dưới/phía trước sân bay 01; không nằm trên cổng hoặc gắn vào cảnh sân bay.
- Vào game lần đầu ở điểm 01, số vòng bằng 0, chưa nhận mảnh tại xuất phát. Điểm 01 vẫn phát mảnh nếu một lượt chơi thực sự dừng tại đó.
- Mỗi lần đi thêm 12 bước kể từ xuất phát là hoàn thành một vòng. Qua cổng vẫn tính vòng dù lượt đổ chưa kết thúc; bước dư tiếp tục sang vòng mới.

### 4.2. Danh sách điểm trên map mới nhất

Tên hiển thị dưới đây bám bản hình đã trao đổi. Một số nhãn đang là tên quốc gia; tên sân bay cụ thể và mã sân bay sẽ xác nhận khi hoàn thiện nội dung, chưa tự mặc định mỗi quốc gia chỉ có một sân bay.

| Điểm | Nhãn hiện tại | Hình gợi nhớ trên bản concept | Vai trò |
|---:|---|---|---|
| 01 | Hà Nội | Cổng kiến trúc truyền thống, hoa đào, sân bay nhỏ | Xuất phát / Hoàn thành vòng và nhận mảnh khi dừng |
| 02 | Đà Nẵng | Cầu Rồng | Điểm đến |
| 03 | TP. HCM | Cụm cao ốc | Điểm đến |
| 04 | Bangkok | Cụm đền mái vàng | Điểm đến |
| 05 | Singapore | Merlion | Điểm đến |
| 06 | Nhật Bản | Cổng torii, hoa anh đào, núi | Điểm đến |
| 07 | Dubai | Công trình dạng cánh buồm | Điểm đến |
| 08 | Pháp | Tháp Eiffel | Điểm đến |
| 09 | Ý | Đấu trường Colosseum | Điểm đến |
| 10 | Anh | Tháp đồng hồ và kiến trúc Westminster | Điểm đến |
| 11 | Úc | Nhà hát Opera Sydney | Điểm đến |
| 12 | Mỹ | Tượng Nữ thần Tự do, cụm cao ốc | Điểm đến rồi nối về 01 |

### 4.3. Luật di chuyển và chuyển vòng

- Một nút xúc xắc bằng một điểm đến tiếp theo. Từ 01, ra 1 thì đến 02; ra 4 thì đến 05. Chiều dài đường vẽ và độ dài hoạt ảnh không làm thay đổi số bước gameplay.
- Chỉ điểm dừng cuối lượt phát mảnh. Đi qua sân bay hoặc cổng không tự phát mảnh.
- Ví dụ ở 11, ra 4: **12 → 01 → 02 → 03**. Được cộng một vòng khi qua 01; nhận mảnh tại 03, không nhận mảnh tại 01 hoặc 12.
- Ví dụ ở 11, ra 2: **12 → 01**. Vừa cộng một vòng vừa nhận mảnh của 01 vì đây là điểm dừng.
- Các lần quay lại điểm đã ghé vẫn phát mảnh theo cấu hình. Không reset album, lượt còn lại hoặc thành tích khi sang vòng mới.
- Sau vòng đầu tiếp tục đúng map và thứ tự trên; chưa tự tăng giá trị mảnh theo vòng.

**Giả định cho prototype:** xúc xắc 1–6 công bằng; random đều giữa các mảnh trong cùng một bộ, chưa thêm độ hiếm riêng.

Với giả định này, mỗi lượt trung bình đi 3,5 điểm. Tính theo tốc độ tích lũy bước dài hạn, 12 bước tương ứng khoảng 3,4 lượt và 24 bước khoảng 6,9 lượt. Số lượt thực tế để lần đầu đạt một mốc còn phụ thuộc kết quả và bước vượt mốc; không cam kết số booking cố định để nhận quà. Map ngắn hơn làm vòng hoàn thành nhanh hơn, nên các mốc quà vòng cần cân lại trước khi công bố.

## 5. Bưu thiếp, mảnh ghép và quà đổi bộ

### 5.1. Cấu hình minh họa

Đề xuất dùng bốn bộ ảnh để có nhiều mục tiêu nhưng album vẫn dễ hiểu. Những tên gọi và mức quà dưới đây đều có thể thay đổi.

| Bộ ảnh | Số mảnh khác nhau để ghép | Quà cho mỗi lần đổi | Số điểm phát bộ trong map 12 điểm |
|---|---:|---|---:|
| Tết sum vầy | 4 | Voucher 10.000đ | 5 |
| Du xuân Việt Nam | 6 | Voucher 20.000đ | 3 |
| Du xuân châu Á | 6 | Voucher 30.000đ | 3 |
| Hành trình thế giới | 8 | Voucher 50.000đ | 1 |

Phân bổ tạm để khớp 12 điểm: **Tết sum vầy: 01, 02, 03, 04, 06; Du xuân Việt Nam: 05, 07, 11; Du xuân châu Á: 08, 09, 10; Hành trình thế giới: 12.** Đây là phân bổ phần thưởng đề xuất, chưa được duyệt và không quy định điểm phải thuộc đúng vùng địa lý mang tên bộ ảnh. Có thể đổi tên bộ hoặc đổi phân bổ sau khi cân bằng.

Mỗi sân bay chỉ phát một bộ trong cấu hình này. Các sân bay cùng bộ nên được rải trên bản đồ để tránh một đoạn dài chỉ có một loại thưởng. Bộ giá trị cao khó hoàn thành hơn do ít sân bay phát hơn và/hoặc nhiều loại mảnh hơn. Các bộ được mở sưu tập ngay từ đầu.

**Đây là cấu hình minh họa, chưa được cân bằng bằng dữ liệu.** Tỷ lệ số sân bay không đồng nghĩa chính xác với xác suất nhận thưởng ở từng lượt. Đủ 6 mảnh khác nhau cũng không đồng nghĩa chỉ cần 6 lần nhận, vì có mảnh trùng.

### 5.2. Cách giữ mảnh trùng và đổi bộ

- Mỗi mảnh có số lượng riêng; một bưu thiếp 4 mảnh cần đủ A, B, C và D, không phải bất kỳ 4 mảnh nào.
- Ví dụ kho đang có A × 3, B × 1, C × 1, D × 1: đổi một bộ sẽ còn A × 2, B × 0, C × 0, D × 0.
- Người chơi chủ động bấm đổi. Mỗi lần đổi sử dụng một bộ hoàn chỉnh và tạo một phần thưởng tương ứng.
- Nếu việc đổi chưa thành công, mảnh phải được giữ nguyên hoặc hoàn lại; không để người chơi mất mảnh mà không có quà.
- Sau khi đổi, ảnh hoàn thiện vẫn được ghi nhận trong album cùng số lần đã đổi. Tiến độ thu thập cho lần kế tiếp hiển thị riêng.
- Nhận mảnh trùng vẫn có giá trị cho lần ghép sau. Giao diện ghi “Mảnh đã có · Số lượng hiện tại: 3”, tránh tạo cảm giác nhận nhầm phần thưởng.
- Bản đầu chưa có tặng, mua bán, trao đổi mảnh giữa người chơi hoặc quy đổi mảnh trùng thành điểm.

### 5.3. Quà theo vòng bay

**Chưa khóa lại mốc quà sau khi giảm map xuống 12 điểm.** Tạm giữ bảng dưới để minh họa UI; không xem đây là mức thưởng đã chốt. Các mốc tương ứng 24, 60 và 120 bước tích lũy, nhanh hơn đáng kể so với map cũ. Cần mô phỏng và duyệt ngân sách trước khi áp dụng.

| Tổng số vòng đã hoàn thành | Quà minh họa | Số lần nhận |
|---:|---|---|
| 2 vòng | Voucher 30.000đ | Một lần trong chương trình |
| 5 vòng | Voucher 50.000đ | Một lần trong chương trình |
| 10 vòng | Thú nhồi bông linh vật Bảo Gia Trần | Một lần trong chương trình |

Các mốc cộng dồn: người đạt 10 vòng có thể nhận cả ba mốc, ngoài các quà đổi bộ. Qua vòng 10 vẫn tiếp tục chơi, sưu tập và đổi bộ; chưa thêm mốc vòng mới trong concept này.

Quà theo vòng là nguồn thưởng có tiến độ rõ ràng ngay cả khi người chơi liên tục nhận mảnh trùng. Mức quà, số mốc, tồn kho và giới hạn nhận phải được cân theo ngân sách trước khi công bố. “Đổi nhiều lần” không mặc nhiên đồng nghĩa ngân sách quà không giới hạn.

## 6. Lượt chơi, booking và trường hợp thu hồi

### 6.1. Cộng và sử dụng lượt

- Booking xuất thành công, thuộc điều kiện chương trình, được cộng lượt một lần.
- Mặc định 2 lượt; nhóm booking giá trị cao được tổng cộng 5 lượt. Chưa đặt ngưỡng tiền cụ thể và chưa quyết định phần tiền nào của booking dùng để xét.
- Một lượt đổ tiêu tốn một lượt trong số dư. Không mua lượt bằng tiền trong phạm vi bản đầu.
- Lượt được tích trong thời gian chương trình; hết chương trình thì ngừng chơi. Hạn đổi mảnh và hạn dùng voucher là các mốc riêng cần duyệt.
- Không giới hạn số lượt/ngày. Prototype ưu tiên đổ từng lần, có tùy chọn rút ngắn hoạt ảnh; chưa cần đổ hàng loạt.

### 6.2. Void/refund — hướng xử lý tạm

Với booking bị hủy hoặc hoàn toàn bộ và không còn đủ điều kiện, thu hồi số lượt đã cấp cho booking đó:

1. Trừ các lượt chưa sử dụng trong số dư.
2. Nếu không đủ, ghi nhận số lượt còn phải thu hồi và bù trừ vào lượt phát sinh sau.
3. Hiển thị rõ lý do cùng booking liên quan trong lịch sử.

Ví dụ phải thu hồi 5 lượt nhưng chỉ còn 2: số dư về 0, còn phải thu hồi 3. Booking tiếp theo được 5 lượt thì người chơi thực nhận 2 lượt.

**Đề xuất cho trải nghiệm:** không cho linh vật chạy lùi và không tự xóa album đã hiển thị. Khi còn lượt phải thu hồi, tạm dừng đổi/nhận quà mới cho đến khi được bù đủ hoặc vận hành xử lý. Giao diện cần giải thích lý do, không chỉ khóa nút.

**Phần cần hoàn thiện trước khi chạy thật:** quà đã dùng/đã giao, quà đang chờ giao, refund một phần, booking đổi vé hoặc tái xuất. Bù trừ lượt tương lai chưa giải quyết hết các trường hợp này; dev không tự suy ra chính sách tài chính từ concept. Cần thống nhất cách đối soát tiến trình và điều kiện nhận quà với vận hành.

## 7. Bảng xếp hạng

**Phương án v0.2:** bảng “F2 xuất vé nổi bật”, xếp giảm dần theo số booking xuất thành công còn hợp lệ trong thời gian chương trình.

Lựa chọn này phục vụ trực tiếp mục tiêu tăng booking và không làm thứ hạng phụ thuộc vào kết quả xúc xắc. Tiến trình vòng bay và album vẫn là thành tích riêng trong game.

- Mỗi mã F2 có một dòng; hiển thị tên đại lý/tên hiển thị, số booking hợp lệ và thứ hạng.
- Khi bằng số booking, tạm đề xuất cùng thứ hạng. Nếu bổ sung quà Top có giới hạn suất thì phải có quy tắc xử lý đồng hạng được duyệt riêng.
- Có Top 3 nổi bật, danh sách Top 20 và dòng “Thứ hạng của bạn” kể cả khi ngoài Top 20.
- Booking void/refund toàn bộ bị loại khỏi số đếm; trường hợp hoàn một phần chờ quy tắc nghiệp vụ.
- Không công khai doanh thu, thông tin hành khách hoặc chi tiết booking của đại lý khác.
- Bản đầu dùng bảng toàn chương trình, chưa chia tuần/tháng và chưa mặc định có quà Top. Thiết kế có thể chừa chỗ cho nhãn quà khi công ty quyết định bổ sung.

## 8. Định hướng UI/UX dành cho design

### 8.1. Cảm giác và hình ảnh

Hướng hình ảnh đã được người đề xuất đồng ý: **game 2D/2.5D mềm, khối bo tròn như đồ chơi**, vui và có không khí Tết; không cần tái tạo toàn bộ cảnh thành mô hình 3D chuyển động.

- Mascot tham chiếu đã được cung cấp: nhân vật thú bông trắng, mũ máy bay xanh, trang phục Tết đỏ–vàng, cưỡi dê trắng có sừng vàng. Giữ đặc điểm nhận diện; đơn giản chi tiết lông và hoa văn khi dùng ở kích thước nhỏ.
- Mỗi điểm dùng đảo mây riêng, sân bay nhỏ và một biểu tượng địa danh chính; giảm chi tiết phụ để rõ đường đi và bảng tên.
- Nền trời xanh và mây trắng/kem; điểm nhấn đỏ–vàng Tết. Bản mới giảm các cụm mây lặp, thêm nét gió trang trí, cánh hoa đào, điểm sáng vàng và họa tiết la bàn/máy bay mờ ở khoảng trống. Các họa tiết nền có độ tương phản thấp, không giống điểm thưởng hoặc nhánh đường.
- Hoa đào và đèn lồng điểm ở góc hoặc quanh cổng xuất phát, không lấn vào tên sân bay và tuyến di chuyển.
- Bảng tên riêng dưới mỗi đảo; nội dung chữ là lớp UI có thể sửa, dịch và điều chỉnh trên mobile. Chữ trong ảnh concept là minh họa vị trí, không đóng cứng vào nền khi triển khai.
- Bưu thiếp là một ảnh lớn chia thành các mảnh có vị trí rõ ràng. Mảnh thiếu hiển thị đường viền hoặc bóng mờ; mảnh đã có lắp đúng vị trí.
- Bộ ảnh có tên/biểu tượng riêng. Màu trang trí trong map không mặc nhiên quyết định nhóm thưởng.

**Nền tảng:** hệ thống công ty có web và mobile. Đề xuất dùng chung một thế giới map và tiến trình; cách tích hợp trong web/mobile cần dev xác nhận. Mobile chơi dọc là hướng mặc định, xoay ngang là lựa chọn thêm, không bắt buộc. Desktop và mobile xem các vùng khác nhau của cùng map.

### 8.2. Các màn hình và lớp giao diện chính

| Màn hình/lớp giao diện | Nội dung cần có | Hành động chính |
|---|---|---|
| Giới thiệu lần đầu | Cách nhận lượt; đi đến sân bay; ghép ảnh; nhận quà | Bắt đầu hành trình |
| Bản đồ chính | Mascot, vị trí, số lượt, số vòng, mốc quà tiếp theo, lối vào album | Đổ xúc xắc |
| Thông tin sân bay | Tên điểm đến, bộ ảnh có thể rơi | Xem bộ ảnh |
| Kết quả lượt chơi | Sân bay vừa đến, mảnh nhận được, mới/trùng, tiến độ bộ | Chơi tiếp / Xem album |
| Album và chi tiết bộ | Ảnh ghép, số lượng từng mảnh, quà tương ứng, số lần đã đổi | Đổi một bộ |
| Quà vòng bay | Thanh tiến độ và các mốc đã đạt/chưa đạt/đã nhận | Nhận quà mốc |
| Quà của tôi | Voucher, điều kiện/hạn dùng; trạng thái quà hiện vật | Xem quà / Cung cấp thông tin nhận |
| Bảng xếp hạng | Top đại lý, thứ hạng cá nhân, tiêu chí xếp hạng | Xem thành tích |
| Thể lệ và lịch sử | Cộng/thu hồi lượt, kết quả đổ, nhận mảnh, đổi quà | Tra cứu / Liên hệ hỗ trợ |

Không cần tách mọi mục thành trang riêng: kết quả có thể là popup, album là panel, chi tiết bộ là màn con. Ưu tiên đường đi ngắn từ bản đồ sang đổi quà.

### 8.3. Bố cục web/mobile và hoạt ảnh

| Thành phần | Desktop | Mobile dọc |
|---|---|---|
| Vùng xem map | Vùng rộng, thấy nhiều điểm hơn | Tập trung khu vực quanh mascot, dự kiến 3–5 điểm tùy kích thước |
| Khám phá | Kéo map; có tổng quan | Vuốt map; có tổng quan và nút về vị trí của tôi |
| Camera khi đi | Bám mascot khi cần | Tự theo mascot để rõ đường đi và điểm dừng |
| Nút đổ, số lượt, album | Panel cạnh hoặc dưới map | Thanh thao tác cố định phía dưới, tránh vùng nội dung hệ thống |
| Tên điểm đến | Bảng tên dễ đọc | Giữ cỡ chữ đọc được; không thu nhỏ toàn bộ 12 nhãn để ép vừa màn hình |

- Map là vùng chính; số lượt và nút đổ luôn dễ thấy. Cần dựng hai frame desktop/mobile với cùng một đoạn map để kiểm tra trước khi khóa bố cục.
- Mascot là lớp riêng trên mặt đường, phía dưới sân bay xuất phát. Mỗi điểm cần một vị trí dừng trên đường rõ ràng, độc lập với vị trí landmark và bảng tên; vị trí chơi 01 vẫn thuộc sân bay Hà Nội, không tạo điểm thứ 13.
- Tách tài sản: nền trang trí; đường bay; đảo/sân bay/landmark; bảng tên; cổng xuất phát; mascot; hiệu ứng. Không bàn giao chỉ một ảnh phẳng rồi kỳ vọng tất cả thành phần tự chuyển động riêng.
- Đề xuất animation bản đầu: cảnh sân bay đứng yên; mascot di chuyển theo tuyến, nhún nhẹ, đổi hướng; điểm dừng sáng lên và bật hiệu ứng nhận mảnh. Có trạng thái đứng chờ, di chuyển, đến nơi và mừng nhận quà; chưa cần hoạt ảnh 3D cho toàn cảnh.
- Chỉ **12 vị trí dừng gameplay**. Đường cong giữa hai điểm là quãng hoạt ảnh, không tạo thêm bước hoặc lượt nhận thưởng. Tọa độ các điểm và tuyến phải được xác định riêng, không suy từ các cụm mây trang trí trong ảnh.
- Tên điểm không di chuyển cùng mascot và không bị mascot che. Bảng tên nằm sát đảo; đường đi có khoảng trống riêng.
- Luôn hiển thị mốc quà tiếp theo theo cấu hình hiện hành. Khi đi qua 01, cập nhật số vòng ngay; phần mảnh chỉ xuất hiện tại điểm dừng cuối.
- Nếu một lượt vừa đủ bộ vừa đạt mốc vòng, gom kết quả trong một thông báo có hai phần.
- Cho phép giảm/rút ngắn chuyển động. Bỏ qua hoạt ảnh chỉ đổi cách trình bày, không đổi kết quả đã ghi nhận.

### 8.4. Trạng thái cần có trong prototype

| Trạng thái | Cách thể hiện đề xuất |
|---|---|
| Hết lượt | Khóa nút đổ, giải thích cách nhận thêm lượt từ booking |
| Booking đang đồng bộ | Hiển thị trạng thái cập nhật và lối vào lịch sử; không tự hứa thời gian cộng khi chưa thống nhất với dev |
| Đang đổ/di chuyển | Ngăn nhấn trùng; vẫn thấy số lượt và kết quả đang xử lý |
| Nhận mảnh trùng | Hiển thị số lượng tăng và ý nghĩa dùng cho bộ kế tiếp |
| Đủ bộ | Nút đổi nổi bật, nêu rõ quà sẽ nhận và mảnh sẽ sử dụng |
| Mạng gián đoạn | Tải lại trạng thái đã lưu; không yêu cầu đổ lại một lượt đã ghi nhận |
| Lượt đang cần thu hồi | Hiển thị số lượt cần bù và lý do hạn chế nhận quà |
| Quà không còn khả dụng | Thông báo trước khi xác nhận đổi, giữ mảnh; cách bù/quà thay thế cần vận hành duyệt |
| Chương trình kết thúc | Ngừng đổ; hiển thị các hạn nhận/đổi quà đã được công bố |

## 9. Ghi chú bàn giao để trao đổi với dev

Đây là các hành vi cần được bảo đảm, chưa chỉ định công nghệ, cấu trúc API hoặc cơ sở dữ liệu.

| Nhóm | Điều cần thống nhất khi triển khai |
|---|---|
| Danh tính | Gắn booking, lượt, album, quà và thứ hạng vào đúng mã F2; xác định nhân viên nào có quyền đổi quà |
| Đồng bộ booking | Nhận trạng thái xuất/void/refund; một sự kiện hoặc booking không được cộng/thu hồi lặp ngoài ý muốn |
| Kết quả chơi | Máy chủ quyết định và lưu kết quả xúc xắc, vị trí, mảnh nhận được; hoạt ảnh chỉ trình bày kết quả |
| Chơi đồng thời | Hai nhân viên hoặc hai tab không được cùng tiêu một lượt hay đổi cùng một bộ mảnh |
| Đổi thưởng | Trừ mảnh và cấp quyền nhận quà phải nhất quán; nhấn lại hoặc mất mạng không tạo quà trùng |
| Mốc vòng | Xuất phát 01 với 0 vòng; mỗi 12 bước cộng một vòng; qua 01 và dừng tại 01 đều tính đúng, mảnh chỉ phát tại điểm dừng; mỗi mốc quà chỉ nhận một lần |
| Map và mascot | 12 vị trí dừng trên đường theo thứ tự 01–12; tuyến 12 nối lại 01; mascot/nhãn/cảnh tách lớp, không phát sinh điểm từ trang trí |
| Web/mobile | Cùng tiến trình và map; thay đổi vùng camera và bố cục điều khiển; kiểm tra mobile dọc, cỡ chữ và thao tác kéo |
| Lịch sử | Có thể tra cứu vì sao được cộng/trừ lượt, nhận mảnh nào, đổi quà nào |
| Cấu hình vận hành | Sửa được thời gian, quy tắc cấp lượt, nội dung điểm đến, bộ ảnh, quà, mốc vòng và tồn kho theo quyền |
| Thay đổi giữa chương trình | Có phiên bản cấu hình và thời điểm áp dụng; không âm thầm đổi quyền lợi đã phát sinh |
| Phát quà | Xác nhận tích hợp voucher hiện có hoặc quy trình phát thủ công; quà hiện vật có xác nhận nhận và trạng thái giao |

**Dữ liệu tối thiểu cần hình dung:** mã F2, booking đủ điều kiện, lịch sử lượt, số lượt khả dụng/cần thu hồi, vị trí, tổng bước, số vòng, số lượng từng mảnh, lần đổi bộ, mốc đã nhận, trạng thái quà và số booking dùng để xếp hạng.

## 10. Phạm vi phiên bản đầu

**Bao gồm:** một map lặp 12 điểm khép kín với điểm 01 xuất phát/hoàn thành vòng; một mascot; xúc xắc 1–6; cộng/thu hồi lượt từ booking; bốn bộ ảnh minh họa; lưu mảnh trùng; đổi bộ nhiều lần; quà mốc vòng; bảng xếp hạng toàn chương trình; lịch sử và cấu hình vận hành cơ bản.

**Để giai đoạn sau:** nhiều map, nhiệm vụ hằng ngày, ô đặc biệt, trao đổi mảnh, cơ chế cứu trợ khi thiếu một mảnh quá lâu, đổ hàng loạt, sự kiện nhân lượt theo tuần, phần thưởng xếp hạng và mở rộng hoạt ảnh. Các tính năng này chưa nằm trong ước lượng phạm vi bản đầu.

## 11. Những việc cần chốt trước khi phát triển và chạy thật

Chưa cần giải quyết hết để duyệt hướng hình ảnh. Tuy nhiên, các mục dưới đây phải có người chịu trách nhiệm trước khi dùng concept làm thể lệ hoặc triển khai phát quà.

| Việc cần quyết định | Bên phối hợp chính | Ảnh hưởng |
|---|---|---|
| Số F2, lượng booking dự kiến và ngân sách | Kinh doanh + Vận hành | Cân nhịp chơi, số mảnh, mốc vòng và lượng quà |
| Định nghĩa booking hợp lệ, ngưỡng 2/5 lượt | Kinh doanh + Product + Dev | Nguồn cấp lượt và tiêu chí xếp hạng |
| Quà/tồn kho/giới hạn đổi mỗi F2 | Kinh doanh + Vận hành | Quyền lợi công bố và tổng chi phí |
| Hoàn/hủy một phần, quà đã sử dụng/đã giao | Vận hành + Product | Đối soát và xử lý ngoại lệ |
| Một tiến trình cho F2 hay từng nhân viên | Product + Kinh doanh + Dev | Quyền chơi, quyền đổi và trải nghiệm nhiều tài khoản |
| Thời điểm bắt đầu/kết thúc, hạn đổi và hạn dùng quà | Vận hành | Đồng hồ chương trình và thông báo hết hạn |
| Nguồn voucher, cách nhận thú bông | Vận hành + Dev | Màn Quà của tôi và quy trình giao |
| Tên/mã sân bay chính thức cho 12 nhãn, hình bưu thiếp và phiên bản mascot dùng trong game | Design + Thương hiệu | Bản đồ, album và tài sản hoạt ảnh; hướng style và ảnh mascot đã có |
| Mốc quà vòng sau khi giảm xuống 12 điểm | Kinh doanh + Product + Vận hành | Cân lại tốc độ nhận quà; bảng 2/5/10 vòng chỉ là minh họa |
| Cách tích hợp vào web/mobile và frame mục tiêu | Product + Design + Dev | Vùng camera, quyền tài khoản và bố cục điều khiển |
| Có quà Top hay không | Kinh doanh | Ngân sách và quy tắc đồng hạng/đối soát |

**Cách kiểm tra cân bằng trước khi công bố:** dùng dữ liệu booking thấp/trung bình/cao để mô phỏng lượt chơi, thời gian hoàn thành từng bộ, số lần đổi và tổng quà vòng. Tính riêng chi phí voucher, thú bông và giao hàng. Chưa có các dữ liệu này nên v0.2 không cam kết số booking cần để nhận một voucher hoặc tổng chi phí chương trình.

**Chỉ số theo dõi đề xuất:** số booking hợp lệ/F2, tỷ lệ F2 tham gia, tỷ lệ sử dụng lượt, số bộ đổi thành công, số người đạt mốc vòng, chi phí quà và tỷ lệ thu hồi do refund. Khi đánh giá tăng trưởng booking cần so sánh với nền phù hợp và yếu tố mùa Tết, không quy toàn bộ mức tăng cho game.

## 12. Gói design tiếp theo nên dựng

Từ concept này, có thể dựng một luồng prototype ngắn gồm:

1. Map 12 điểm khép kín với mascot trên đường tại 01, 2 lượt và mốc vòng theo cấu hình tạm; dựng cả desktop và mobile dọc.
2. Đổ xúc xắc, di chuyển và nhận một mảnh mới.
3. Một kết quả nhận mảnh trùng.
4. Album có một bộ gần hoàn thành và một bộ đã đủ.
5. Đổi bộ thành voucher; xem voucher trong Quà của tôi.
6. Đi qua 01 với bước dư để thấy cộng vòng và tiếp tục; minh họa nhận quà ở mốc tạm 2 vòng.
7. Bảng xếp hạng có dòng đại lý của người chơi.

Bộ prototype này đủ để Design, Product, Kinh doanh và Dev đánh giá cách chơi, bố cục và phạm vi trước khi hoàn thiện đầy đủ tài sản của 12 điểm đến và hoạt ảnh. Những giả định trong v0.2 được thay bằng quyết định thật ở các lần cập nhật sau.
