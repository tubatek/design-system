# Ma trận WCAG 2.2 mức A và AA

Phạm vi gồm Design Lab 0.9.0 và các mẫu UI đi kèm. Đối chiếu [WCAG 2.2 của W3C](https://www.w3.org/TR/WCAG22/). Đánh giá từng quy trình thực tế trước khi dùng kết quả cho sản phẩm khác. Không tính tiêu chí 4.1.1 đã bị loại khỏi WCAG 2.2.

E là có bằng chứng kỹ thuật hoặc kiểm tra mã trong phạm vi mô tả. R là cần kiểm tra bổ sung. N là không áp dụng cho nội dung hiện tại. E không thay thế kết luận tuân thủ. Các tên ngắn như grid, access tương ứng với tệp cùng tên trong [tests](../tests). Xem [hồ sơ kiểm thử](ds-09.md).

| Mã | Phạm vi | Trạng thái | Bằng chứng hoặc việc còn mở |
|---|---|---|---|
| 1.1.1 A | Nội dung phi văn bản | R | studio kiểm tra tên 20 biểu tượng, analytics có bảng số, kiểm lại mô tả biểu đồ với AT |
| 1.2.1 A | Nội dung chỉ âm thanh hoặc chỉ video | N | Không có phương tiện ghi sẵn |
| 1.2.2 A | Phụ đề ghi sẵn | N | Không có video |
| 1.2.3 A | Thay thế nội dung video | N | Không có video |
| 1.2.4 AA | Phụ đề trực tiếp | N | Không truyền trực tiếp |
| 1.2.5 AA | Mô tả âm thanh ghi sẵn | N | Không có video |
| 1.3.1 A | Cấu trúc và quan hệ | R | forms, grid, shell kiểm tra nhãn, cột, landmark. Cần nghe quan hệ tiêu đề với ô khi cuộn |
| 1.3.2 A | Thứ tự có nghĩa | R | access kiểm tra Tab trong mẫu RTL. Cần nghe thứ tự nội dung và chứng từ trên mobile |
| 1.3.3 A | Hướng dẫn không chỉ dựa vào giác quan | E | Grid có hướng dẫn phím bằng chữ, xác nhận có nhãn và mã |
| 1.3.4 AA | Hướng màn hình | E | Không khóa hướng. lab và zoom thử khung dọc và ngang |
| 1.3.5 AA | Mục đích đầu vào | E | Forms khai báo organization và email. Dữ liệu ví dụ thuộc khách hàng giả lập |
| 1.4.1 A | Màu và tín hiệu bổ sung | E | core có nhãn trạng thái, analytics dùng cột và đường kèm bảng |
| 1.4.2 A | Điều khiển âm thanh | N | Không phát âm thanh |
| 1.4.3 AA | Tương phản chữ | R | tokens kiểm tra cặp chính, axe kiểm tra hai nền. Rà thủ công các trạng thái hover và theme tùy biến |
| 1.4.4 AA | Phóng to chữ | R | zoom kiểm tra 400% toàn trang. access-review kiểm tra tràn và cắt nội dung trên 22 trang ở cỡ chữ gốc 200%. Cần xem thủ công phần chồng lấn |
| 1.4.5 AA | Ảnh chứa chữ | E | Chữ nội dung dùng HTML hoặc SVG text. Biểu trưng nhận diện riêng |
| 1.4.10 AA | Reflow | E | zoom ở 1280×1024 và 400%, lab và access kiểm tra 320px, bảng có vùng cuộn riêng |
| 1.4.11 AA | Tương phản thành phần | R | access kiểm tra focus forced colors. Cần đo thủ công đường viền, biểu đồ và trạng thái tương tác |
| 1.4.12 AA | Khoảng cách văn bản | R | access tăng khoảng cách trên mẫu dài ba ngôn ngữ. access-review kiểm tra tràn và cắt nội dung trên 22 trang. Cần xem thủ công phần chồng lấn |
| 1.4.13 AA | Nội dung khi hover hoặc focus | R | forms kiểm tra Escape ở danh sách chọn. Rà thêm phần tử tùy biến khi đổi focus |
| 2.1.1 A | Bàn phím | E | core, forms, grid, shell, access có kịch bản chỉ dùng bàn phím |
| 2.1.2 A | Không kẹt phím | E | core và shell kiểm tra Escape, vòng Tab và trả focus |
| 2.1.4 A | Phím tắt một ký tự | E | Tìm kiếm dùng Control hoặc Meta cộng K. Phím bảng xử lý trong ô |
| 2.2.1 A | Giới hạn thời gian | N | Không có thời hạn thao tác hoặc phiên tự hết hạn |
| 2.2.2 A | Tạm dừng chuyển động | N | Không có carousel, ticker hay nội dung tự cập nhật định kỳ |
| 2.3.1 A | Chớp sáng | E | Không có hiệu ứng chớp hoặc hoạt ảnh lặp |
| 2.4.1 A | Bỏ qua khối lặp | E | shell kiểm tra skip link của Lab và shell độc lập |
| 2.4.2 A | Tiêu đề trang | E | App.vue cập nhật title theo trang và ngôn ngữ |
| 2.4.3 A | Thứ tự focus | R | access, shell, core kiểm tra Tab, Shift+Tab và phục hồi focus. Rà trường hợp thay vai trò lúc mở drawer |
| 2.4.4 A | Mục đích liên kết | E | core kiểm tra mô tả liên kết ngoài, business dùng tên và mã hóa đơn |
| 2.4.5 AA | Nhiều cách điều hướng | E | Menu và hộp tìm kiếm trong Lab |
| 2.4.6 AA | Tiêu đề và nhãn | E | lab, access và forms kiểm tra h1 và nhãn trường |
| 2.4.7 AA | Focus nhìn thấy | R | access xác nhận outline. Rà bằng mắt mọi control trong các trạng thái |
| 2.4.11 AA | Focus không bị che hoàn toàn | R | access kiểm tra điểm giữa nút, grid kiểm tra ô cuối. Rà header và thông báo nổi khi phóng to |
| 2.5.1 A | Cử chỉ con trỏ | E | Không có thao tác bắt buộc nhiều điểm hoặc theo đường vẽ |
| 2.5.2 A | Hủy thao tác trỏ | E | Lệnh qua click. Select chỉ ngăn blur ở mousedown, chọn ở click |
| 2.5.3 A | Nhãn trong tên truy cập | E | lab kiểm tra axe, tên nút ngôn ngữ chứa mã hiển thị |
| 2.5.4 A | Điều khiển bằng chuyển động | N | Không dùng cảm biến |
| 2.5.7 AA | Thao tác kéo | N | Không bắt buộc kéo |
| 2.5.8 AA | Kích thước đích | R | axe wcag22aa kiểm tra trạng thái mặc định, kiểm thêm khoảng cách mục tiêu trong popup và compact |
| 3.1.1 A | Ngôn ngữ trang | E | access và lab kiểm tra html lang khi đổi và tải lại |
| 3.1.2 AA | Ngôn ngữ từng phần | R | TtLocale đặt lang riêng, tùy chọn ngôn ngữ có lang. Cần nghe chuyển giọng thật |
| 3.2.1 A | Đổi focus | E | Điều hướng chủ động qua liên kết hoặc nút, Tab không tự mở trang |
| 3.2.2 A | Nhập liệu | E | forms và analytics cập nhật tại chỗ không chuyển trang |
| 3.2.3 AA | Điều hướng nhất quán | E | Danh sách pages dùng chung cho desktop và mobile |
| 3.2.4 AA | Nhận diện nhất quán | E | Các màn hình dùng cùng nút, kiểu trạng thái và hành động đóng |
| 3.2.6 A | Trợ giúp nhất quán | N | Không có phương thức liên hệ hoặc công cụ hỗ trợ lặp lại |
| 3.3.1 A | Xác định lỗi | E | forms và access kiểm tra aria-invalid và mô tả lỗi bằng chữ |
| 3.3.2 A | Hướng dẫn nhập | E | Nhãn luôn hiện và đơn vị đi kèm trường tiền |
| 3.3.3 AA | Gợi ý sửa | E | Email trùng và tiền tệ có thông báo định hướng sửa |
| 3.3.4 AA | Hạn chế lỗi giao dịch | N | Lab không tạo giao dịch thật. business vẫn kiểm tra bước xem lại và hủy |
| 3.3.7 A | Tránh nhập lặp | E | business giữ dữ liệu khi quay lại bước trước, forms giữ các trường hợp lệ |
| 3.3.8 AA | Xác thực dễ tiếp cận | N | Không có đăng nhập trong Lab |
| 4.1.2 A | Tên, vai trò và giá trị | R | Kiểm tra cây trợ năng của trường và lưới, [NVDA đã thử hai luồng trên RC](assistive.md), chờ VoiceOver |
| 4.1.3 AA | Thông báo trạng thái | R | core kiểm tra một lần cập nhật DOM. [NVDA ghi nhận Validated một lần](assistive.md), còn VoiceOver và các thông báo khác |
