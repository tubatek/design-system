# Nghiệm thu TubaTek UI v1.0.0 · 30/12/2026

**72/72 mục đã chốt cho v1.0.0.** Founder đã phê duyệt nghiệm thu ngày 30/12/2026. Không còn P0 mở trong [backlog](backlog.csv). Phạm vi bao gồm hai quyết định riêng về bằng chứng cho [DS-09B](#ds-09b) và [DS-11F](#ds-11f).

## Phạm vi đối chiếu

Bản [v1.0.0](https://github.com/tubatek/design-system/releases/tag/v1.0.0) tại 6e04e2dd76213731d550ef9152d0647deec9f3a8. Chỉ phát hành gói ổn định @tubatek/ui@1.0.0. Catalog và bộ công cụ nội bộ vẫn dùng mốc RC. Kiểm tra lại cả 8 SHA-256 trong [danh sách RC](rc/SHA256SUMS) đều khớp.

Trên Windows, cài sạch và chạy npm run verify đạt 4 kiểm thử phân phối, 8 kiểm thử Node khác, 147 kiểm thử Playwright trên Chromium, Firefox và WebKit, kiểm tra adapter, rollback và 22 trang khi tăng cỡ chữ và khoảng cách văn bản. npm audit báo 0 tại thời điểm kiểm tra. Đã thử riêng CLI tạo demo, build, bấm bộ đếm 0 → 1, thay mẫu TtDocument và build lại. Đây là kiểm tra tự động. Chưa kết luận đạt toàn bộ WCAG 2.2 AA.

## Cách ghi kết quả

Tạo bản riêng cho mỗi lượt. Ghi commit, diff nếu chưa commit, ngày giờ, người thử, thiết bị, hệ điều hành, trình duyệt, ngôn ngữ, phiên bản công cụ và mã lỗi nếu có. Không thay bằng chứng [RC đóng băng](ds-12.md). Gói tạo trong dist có thể trùng tên và khác hash với RC. Không phân phối.

## DS-09B

Dùng dữ liệu giả và [kịch bản Forms, Grid](assistive.md). Ghi riêng lời đọc thực tế, focus, kết quả và bước tái hiện lỗi cho mỗi dòng.

Ngày 30/12/2026, Lab tiếng Anh tại de1741e, Windows, Firefox Nightly 153.0 và NVDA portable 2026.3.3. Người thử nghe trực tiếp trong lúc điều khiển qua Windows UI Automation và bàn phím. Tắt ghi log. Chỉ tính lần mở hộp thoại thành công sau khi kiểm tra lại foreground. Mỗi thông báo dưới đây được xác nhận nghe một lần, không lặp. Đây là bản tóm tắt, không phải bản chép lời.

| Bước | NVDA và Firefox | VoiceOver |
|---|---|---|
| Gửi trống, lặp lại theo yêu cầu | Focus Customer name. Lượt xác nhận nghe lỗi một lần | Chưa thử |
| Chọn Đà Nẵng, email trùng | Focus Email. Nghe Email already in use | Chưa thử |
| Đổi email, gửi lại | Nghe Validated | Chưa thử |
| Chọn INV-00001 | Nghe mã, dòng, cột, selected | Chưa thử |
| Edit Note INV-00003, lưu Checked | Nghe tên hộp thoại, mã, Checked. Focus về ô | Chưa thử |
| Mở lại, nhập Ignore, Cancel | Nghe Checked. Focus về đúng ô | Chưa thử |

**DS-09B đã được founder chấp nhận cho v1.0.0 dựa trên NVDA và WebKit.** Tiêu chí ban đầu yêu cầu NVDA và VoiceOver. Ngoài lượt nghe NVDA trên Windows nêu trên, đã giải nén Lab dựng từ tag v1.0.0 và chạy Playwright WebKit qua loopback. Đã kiểm tra lỗi khi gửi trống, email trùng và hợp lệ, chọn INV-00001, lưu Checked, hủy Ignore và trả focus về ô ghi chú INV-00003.

**Chưa thử VoiceOver trên Mac thật.** WebKit chỉ kiểm tra hành vi giao diện và focus. Chưa có bằng chứng lời đọc VoiceOver trên thiết bị Apple. Lượt nghe NVDA sau RC chưa đánh giá riêng lời đọc khi sắp xếp, chọn City hay toàn bộ phím tắt. [Phiếu kiểm tra bổ sung](field-checks.md) vẫn có thể dùng cho lần thử sau. Quyết định này không chứng nhận tuân thủ WCAG 2.2 AA.

Windows dùng Firefox chỉ mở Lab ở loopback. Chạy NVDA portable với tùy chọn --disable-logging, nghe trực tiếp, không thu âm, không bật Speech Viewer. Kiểm tra foreground trước mỗi bước. Khi mất foreground, dừng, loại lượt đó và chỉ chạy lại khi đã cách ly được phiên thử. Thử cả F2, Enter, Escape và Tab tới Lưu, Hủy. Kiểm tra focus không thoát hộp thoại trước khi đóng.

## DS-11F

**Đã chốt theo quyết định của founder cho v1.0.0.** Tiêu chí ban đầu yêu cầu hai người thử mới độc lập. Founder đồng ý dùng hai phiên Codex độc lập để nghiệm thu Quickstart. Cả hai đều là AI. Không suy ra thời gian học của developer mới từ số đo này.

Ngày 30/12/2026 (UTC+7), mỗi phiên clone riêng tag v1.0.0 trên cùng máy Windows, Node 24.11.1, npm 11.18.0. Không xem kết quả của nhau. Đo từ trước khi đọc hướng dẫn đến khi cài đặt, build và bấm thành công nút TubaTek từ 0 lên 1. Mỗi lượt dưới 15 phút, không đặt lại đồng hồ. Sau đó cả hai lấy mẫu hóa đơn từ Portal, thay demo/Example.vue, kiểm tra tổng 10 ₫ và build lại thành công.

| AI | Trình duyệt qua Playwright | Bắt đầu | Bộ đếm đạt 1 | Thời gian |
|---|---|---|---|---|
| Codex A | Chromium | 23:10:22.488 | 23:11:33.408 | 70,920 giây |
| Codex B | Edge | 23:10:33.040 | 23:11:19.264 | 46,224 giây |

A điều chỉnh cách truyền cổng trong PowerShell. B dùng tùy chọn bỏ audit khi cài, tìm nhầm App.vue rồi bấm Save trước khi chọn đúng nút. Hai phiên dùng cổng riêng và không nhận trợ giúp. Đây là thử nghiệm CLI tại tag đã nêu với catalog RC, tách biệt với kiểm tra cài gói npm.

## DS-12C, E, F

- **DS-12C · Đã duyệt phạm vi.** Founder xác nhận quyền cấp Apache-2.0 cho mã nguồn, token và tài liệu gốc, Copyright 2026 TubaTek. Loại trừ logo và thương hiệu. Giữ điều khoản riêng của bên thứ ba theo [NOTICE](../NOTICE), [kiểm kê](ds-12.md) và [THIRD_PARTY](../THIRD_PARTY.md).
- **DS-12E · Founder đã duyệt nghiệm thu ngày 30/12/2026.** Khi phát hành v1.0.0, DS-09B và DS-11F còn mở theo ngoại lệ. Sau đó founder đã chấp nhận hai lượt Codex độc lập cho DS-11F và kết quả NVDA cùng WebKit cho DS-09B, rồi duyệt nghiệm thu @tubatek/ui@1.0.0. Không còn P0 mở. [Biên bản quyết định](field-checks.md#ds-12e) ghi commit và checksum. Phê duyệt này chỉ áp dụng cho v1.0.0.
- **DS-12F · Đã phát hành và kiểm tra.** [Workflow 52732681841](https://github.com/tubatek/design-system/actions/runs/52732681841) thành công. SHA-256 tarball npm trùng [giá trị đã duyệt](../.github/npm-release.sha256). Registry trả latest 1.0.0 và metadata provenance. Cài mới từ npm, đối chiếu SHA-512 lockfile và import Vue, MFE, React, Web Components đều đạt. npm run cdn:verify đã đối chiếu byte, CSS và thao tác bấm trên jsDelivr. Bản phát hành có hai SBOM và manifest checksum.

## Lịch sử kiểm tra trước phát hành trên Windows

Trên mã sửa từ 169f3db, npm run build đạt. npm test đạt 8/8 Node, Quickstart, consumer, zoom 22 trang và 144/144 Playwright. Sau đó chạy riêng npx playwright test grid-dialog đạt thêm 3/3 cho Tab, Hủy và axe trong hộp thoại tiếng Việt. Chromium, Firefox, WebKit đều đạt ca cảm ứng mô phỏng 390 × 844. node scripts/access-review.mjs đạt 22 trang ở mỗi chế độ phóng chữ và giãn chữ. npm audit báo 0 tại thời điểm chạy.

npm run rc kiểm tra API, cài bản build private và quay lại 0.11.0 thành công. SHA-256 gói thử là 3caabfc9c71c033714a7b7cc1e4bdac8273c577a2de257bc0fdc7d838e28e73a. Cả 8 mục trong docs/rc/SHA256SUMS vẫn khớp. Không áp dụng kết quả này cho lời đọc thực tế.
