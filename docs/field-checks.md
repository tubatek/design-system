# Phiếu thử v1.0.0

Mỗi người giữ một bản riêng. Chỉ ghi mã người thử, thiết bị, phiên bản phần mềm, giờ và kết quả. Giữ bản điền ở nơi riêng tư. Không gửi mật khẩu, thông tin khách hàng hoặc log phiên đăng nhập.

## DS-11F · Phiếu gốc tham khảo

Đã [nghiệm thu bằng AI](acceptance.md#ds-11f). Nếu thử bổ sung với người mới, gửi riêng phần này cho A và B.

Mỗi người mới cần Node 22.12+ hoặc Node 24, npm, Git và kết nối npm. Chuẩn bị một bản sạch trong thư mục mới trước khi bắt đầu. Không dùng bản đã cài dependency hoặc demo có sẵn.

~~~sh
git clone --depth 1 --branch v1.0.0 https://github.com/tubatek/design-system.git
cd design-system
node -v
npm -v
~~~

Bấm giờ khi bắt đầu đọc [Quickstart](ds-11.md#quickstart). Làm độc lập, không xem kết quả của người còn lại. Tính cả thời gian cài đặt và build.

~~~sh
npm ci
npm run build
npm run tt -- create demo
npm run tt -- check demo/Example.vue
cd demo
npm install
npm run build
npm run dev
~~~

1. Mở URL vừa in ra. Bấm nút TubaTek. Dừng đồng hồ khi thấy 0 chuyển thành 1. Mỗi người phải đạt trong tối đa 15 phút, không lấy trung bình.
2. Ghi riêng bước mở terminal thứ hai tại gốc repo, chạy npm run dev, vào [Portal](http://127.0.0.1:4186/#portal), tìm “hóa đơn” và thay nội dung demo/Example.vue bằng ví dụ. Kiểm tra trang demo rồi dừng máy chủ demo bằng Ctrl+C và chạy lại npm run build trong demo.
3. Nếu gặp lỗi hoặc cần trợ giúp, ghi thời điểm và bước vướng. Giữ kết quả lần đầu kể cả khi thử lại thành công.

~~~text
Mã A hoặc B / ngày / hệ điều hành / Node / npm:
Bắt đầu / kết thúc / tổng phút và giây:
Build thành công / bộ đếm 0 → 1:
Hóa đơn hiển thị / build lại:
Lỗi hoặc hỗ trợ đã nhận:
~~~

## DS-09B · Phiếu thử bổ sung trên Mac

Mục này đã được [nghiệm thu bằng NVDA và WebKit](acceptance.md#ds-09b). Chưa thử VoiceOver trên Mac thật. Các bước sau dùng để bổ sung bằng chứng khi có thiết bị.

Dùng bản sạch như trên. Từ gốc repo chạy npm ci và npm run dev. Mở Safari, chọn tiếng Anh trong Lab. Bật VoiceOver bằng Command + F5 hoặc trong cài đặt Trợ năng. Nếu VoiceOver giữ phím mũi tên, tương tác với bảng bằng Control + Option + Shift + mũi tên xuống. Ghi phím thực tế sử dụng và mọi bước không thể hoàn tất.

1. Mở [Forms](http://127.0.0.1:4186/#forms). Bấm Validate khi trống. Ghi tên trường đầu, lỗi bắt buộc, vị trí focus và số lần thông báo.
2. Nhập Demo, used@example.com, tìm da nang, chọn Đà Nẵng bằng bàn phím, ngày 2027-02-01 và hạn mức 20000. Validate rồi đổi sang test@example.com và Validate lại. Ghi riêng lỗi email trùng và thông báo Validated.
3. Mở [Grid](http://127.0.0.1:4186/#grid). Sắp xếp, nghe tên cột và chiều sắp xếp. Trả về thứ tự gốc. Chọn INV-00001, kiểm tra mã, dòng, cột và trạng thái chọn. Thử phím điều hướng theo [DS-09](ds-09.md).
4. Mở Edit Note INV-00003. Nghe tên hộp thoại và trường Note. Lưu Checked, kiểm tra focus. Mở lại, nhập Ignore, hủy và xác nhận vẫn còn Checked. Ghi mọi chỗ đọc lặp hoặc mất focus. Tắt VoiceOver nếu ban đầu đang tắt.

~~~text
Ngày / macOS / Safari / VoiceOver / ngôn ngữ:
Mỗi bước 1–4 ghi riêng:
Thao tác | lời đọc thực tế | số lần | focus | đạt/lỗi/chưa thử
~~~

## DS-12E

Ngày 30/12/2026, founder đã phê duyệt nghiệm thu cuối cho phạm vi dưới đây. Đây là bản ghi quyết định, không phải chữ ký số.

| Nội dung | Kết quả |
|---|---|
| Gói | @tubatek/ui@1.0.0 |
| Commit phát hành | 6e04e2dd76213731d550ef9152d0647deec9f3a8 |
| SHA-256 tarball | 158ce1511db4aee8efc991f2fe70948f026125bcb7aaabfdc3fd8fc1ffe245c2 |
| [DS-09B](acceptance.md#ds-09b) | Chấp nhận NVDA và WebKit. Chưa thử VoiceOver trên Mac thật. |
| [DS-11F](acceptance.md#ds-11f) | Chấp nhận hai phiên AI Codex độc lập. |
| Backlog | 72/72 mục đã chốt, không còn P0 mở. |
