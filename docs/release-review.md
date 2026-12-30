# Rà soát v1.0.0 · 30/12/2026

**69/72 mục đã chốt.** [Bản phát hành](https://github.com/tubatek/design-system/releases/tag/v1.0.0) đã được duyệt ngoại lệ. Ba mục P0 dưới đây vẫn mở trong [backlog](backlog.csv).

| Mục | Bằng chứng đã có | Điều kiện còn thiếu |
|---|---|---|
| DS-09B | [Biên bản NVDA và Firefox](acceptance.md#ds-09b) | Thử Forms và Grid trên thiết bị Apple thật với VoiceOver và Safari. Ghi lời đọc, focus và lỗi từng bước. |
| DS-11F | Đã kiểm tra tự động CLI, bộ đếm và ví dụ hóa đơn | Hai người mới hoàn thành độc lập trong tối đa 15 phút mỗi người. Ghi thời gian từng lượt và mọi hỗ trợ. |
| DS-12E | Đã duyệt ngoại lệ riêng cho v1.0.0 | Khi hai mục trên đạt, founder đối chiếu bằng chứng và ký nghiệm thu đầy đủ. |

Dùng [phiếu thử](field-checks.md) riêng cho từng người. Lưu hồ sơ cá nhân ngoài kho công khai. Khi cập nhật trạng thái, ghi ngày và tham chiếu bằng chứng đã loại bỏ thông tin cá nhân.

## Phân phối

- [Tag v1.0.0](https://github.com/tubatek/design-system/tree/v1.0.0) trỏ tới commit 6e04e2dd76213731d550ef9152d0647deec9f3a8.
- [Gói npm](https://www.npmjs.com/package/@tubatek/ui/v/1.0.0) khớp [SHA-256 đã duyệt](../.github/npm-release.sha256). [Workflow phát hành](https://github.com/tubatek/design-system/actions/runs/52732681841) đã hoàn tất.
- [Biên bản nghiệm thu](acceptance.md) ghi phạm vi Apache-2.0, kết quả cài sạch và kiểm tra jsDelivr. Xem [hướng dẫn tích hợp](distribution.md).
- Các lần thử tự động và tích hợp ứng dụng không thay thế bằng chứng trực tiếp cho DS-09B hoặc DS-11F. Việc bổ sung hồ sơ không thay đổi tag, gói npm hay RC.
