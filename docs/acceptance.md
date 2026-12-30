# Phiếu nghiệm thu private sau 169f3db

Tạo bản riêng cho mỗi lượt. Ghi commit, diff nếu chưa commit, ngày giờ, người thử, thiết bị, hệ điều hành, trình duyệt, ngôn ngữ, phiên bản công cụ và mã lỗi nếu có. Không thay bằng chứng [RC đóng băng](ds-12.md). Gói tạo trong dist có thể trùng tên và khác hash với RC. Không phân phối.

## DS-09B

Dùng dữ liệu giả và [kịch bản Forms, Grid](assistive.md). Ghi riêng lời đọc thực tế, focus, kết quả và bước tái hiện lỗi cho mỗi dòng.

| Bước | NVDA và Firefox | VoiceOver và Safari trên máy Apple thật |
|---|---|---|
| Gửi trống, tên trường và lỗi | Chưa thử | Chưa thử |
| Chọn City, gửi email trùng, sửa rồi gửi | Chưa thử | Chưa thử |
| Sắp xếp, chọn, nghe trạng thái và vị trí | Chưa thử | Chưa thử |
| Mở Note, nghe tên hóa đơn và trường nhập | Chưa thử | Chưa thử |
| Lưu Checked, mở lại và kiểm tra | Chưa thử | Chưa thử |
| Hủy Ignore, kiểm tra giá trị và focus | Chưa thử | Chưa thử |

Windows dùng Firefox chỉ mở Lab ở loopback. Chạy NVDA portable với tùy chọn --disable-logging, nghe trực tiếp, không thu âm, không bật Speech Viewer. Kiểm tra foreground trước mỗi bước. Khi mất foreground, dừng, loại lượt đó và chỉ chạy lại khi đã cách ly được phiên thử. Thử cả F2, Enter, Escape và Tab tới Lưu, Hủy. Kiểm tra focus không thoát hộp thoại trước khi đóng.

## DS-11F

Mỗi người mới nhận riêng một bản sạch và [Quickstart](ds-11.md). Không xem lượt kia. Bấm giờ từ khi đọc hướng dẫn đến khi build thành công và bấm bộ đếm từ 0 lên 1. Ghi riêng phần thay ví dụ hóa đơn, build lại, lỗi và hỗ trợ. Mỗi lượt cần hoàn thành độc lập trong tối đa 15 phút.

| Người | Bắt đầu | Kết thúc | Phút | Build và bộ đếm | Hóa đơn | Hỗ trợ |
|---|---|---|---|---|---|---|
| A | | | | | | |
| B | | | | | | |

## DS-12C, E, F

Founder đối chiếu [kiểm kê](ds-12.md) và thay đổi sau RC. Ghi căn cứ quyền mã và đóng góp, điều khoản công cụ, font, icon, logo, thương hiệu, giấy phép và thông báo đi kèm từng gói. Ghi bên nhận, quyền sử dụng, giới hạn, ngoại lệ, quyết định, người duyệt và ngày. Chưa có quyết định.

DS-12E chỉ ký sau khi đủ bằng chứng P0 tiên quyết. Ghi commit, danh sách gói, phiên bản, SHA-256, phạm vi và người ký. DS-12F cần ủy quyền phát hành riêng, kiểm tra cài sạch sau phát hành và lưu kết quả. Hiện giữ private.

## Kết quả tự động trên Windows

Trên mã sửa từ 169f3db, npm run build đạt. npm test đạt 8/8 Node, Quickstart, consumer, zoom 22 trang và 144/144 Playwright. Sau đó chạy riêng npx playwright test grid-dialog đạt thêm 3/3 cho Tab, Hủy và axe trong hộp thoại tiếng Việt. Chromium, Firefox, WebKit đều đạt ca cảm ứng mô phỏng 390 × 844. node scripts/access-review.mjs đạt 22 trang ở mỗi chế độ phóng chữ và giãn chữ. npm audit báo 0 tại thời điểm chạy.

npm run rc kiểm tra API, cài bản build private và quay lại 0.11.0 thành công. SHA-256 gói thử là 3caabfc9c71c033714a7b7cc1e4bdac8273c577a2de257bc0fdc7d838e28e73a. Cả 8 mục trong docs/rc/SHA256SUMS vẫn khớp. Không áp dụng kết quả này cho lời đọc thực tế.
