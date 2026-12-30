# DS-09B · Bằng chứng trên 1.0.0-rc.1

## Windows

Đã thử [NVDA 2026.3.3](https://www.nvaccess.org/download/) bản portable, bộ cài có chữ ký hợp lệ của NV Access Limited. Firefox Nightly 153.0 do Playwright điều khiển, Lab tiếng Anh. Ghi nhận từ sự kiện Speaking trong log của NVDA. Không có đánh giá chất lượng âm thanh hay thử độc lập của người khiếm thị. Lần đầu cửa sổ thử không ở foreground nên loại kết quả và chạy lại với Firefox ở foreground. Không lưu nhật ký thô trong repo.

| Bước | Kết quả ghi nhận |
|---|---|
| Forms, gửi trống | Customer name, edit, required, invalid entry, Required |
| Điền Demo, used@example.com, tìm da nang, Enter | City, combo box, trạng thái collapsed |
| Ngày 2027-02-01, hạn mức 20000 VND, gửi | Email already in use một lần |
| Sửa thành test@example.com, gửi lại | Validated một lần |
| Grid, chọn ô đầu và Space | Select INV-00001, row 2, column 1, sau đó selected |
| Mũi tên phải, Ctrl+End | Invoice, column 2 rồi Note, row 10001, column 6. Hàng tiêu đề tính là hàng 1 |
| F2, Checked, Enter rồi F2, Ignore, Escape | Đọc lại Checked. Ctrl+Home về dòng 2, cột 1, còn chọn |

## Kiểm tra lại trên mã nguồn sau RC

Bảng Windows ở trên chỉ áp dụng cho RC lưu trữ. Dùng [phiếu mới](acceptance.md) cho bản có hộp thoại.

## Safari trên iPhone hoặc iPad

1. Máy tính và điện thoại dùng chung Wi-Fi riêng đáng tin cậy. Chạy `npm run build`. Trên Windows dùng `ipconfig` tìm IPv4 của card Wi-Fi. Thay địa chỉ ví dụ trong `node scripts/voiceover.mjs 192.168.1.25` bằng IPv4 đó.
2. Mở URL in ra trong Safari. Chỉ bản build Lab được phục vụ trong 15 phút qua HTTP, không mở thư mục mã nguồn. Giữ kín URL ngẫu nhiên. Không chuyển tiếp cổng, không dùng mạng công cộng, chỉ nhập dữ liệu giả. Dừng bằng Ctrl+C. Nếu mạng chặn thiết bị liên lạc, chuyển sang mạng riêng cho phép kết nối.
3. Vào Cài đặt → Trợ năng → VoiceOver. [Hướng dẫn cử chỉ của Apple](https://support.apple.com/guide/iphone/learn-voiceover-gestures-iph3e2e2281/ios). Vuốt phải hoặc trái để chuyển mục, chạm hai lần để kích hoạt. Ghi dòng máy, phiên bản iOS hoặc iPadOS, giọng đọc và ngôn ngữ.
4. Tại Forms thử các bước trên. Ghi xem focus có về ô lỗi, tên trường và lời báo lỗi có rõ, có lặp, có nghe Validated sau khi sửa đúng.
5. Đổi phần cuối URL từ #forms thành #grid. Duyệt tiêu đề, sắp xếp, chọn một dòng, kiểm tra trạng thái và vị trí. Trên Lab sau RC, đặt lại thứ tự gốc, tìm nút Edit Note INV-00003, chạm hai lần. Kiểm tra tên hộp thoại và focus ở trường Note. Nhập Checked, kích hoạt Save và kiểm tra giá trị cùng vị trí focus. Mở lại, thay bằng Ignore, kích hoạt Cancel rồi mở lại để xác nhận vẫn là Checked. Ghi bước bị chặn nếu có. Không coi thao tác chạm hai lần của VoiceOver tương đương sự kiện dblclick của chuột.
6. Ghi kết quả và lời đọc thực tế cho từng bước, chỉ dùng dữ liệu giả. Kiểm tra lại mọi lỗi sau khi sửa.

Đã kiểm tra server ở loopback, WebKit 390 × 844 với touch, mở biểu mẫu và grid thành công. Chưa có kết quả VoiceOver trên máy thật. Bài cảm ứng không kiểm chứng tổ hợp phím macOS. Bài kiểm tra gốc nêu macOS trong hướng dẫn, backlog DS-09B yêu cầu NVDA và VoiceOver. Ghi riêng nền tảng khi nghiệm thu. Không suy rộng thành tuân thủ WCAG cho toàn sản phẩm.
