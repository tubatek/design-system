# Rà soát v1.0.0 · 30/12/2026

**72/72 mục đã chốt.** Founder đã duyệt nghiệm thu v1.0.0 ngày 30/12/2026. [Backlog](backlog.csv) không còn P0 mở. Khi phát hành, DS-09B và DS-11F được phép bổ sung bằng chứng sau. Quyết định cuối giữ nguyên lịch sử ngoại lệ này.

| Mục | Quyết định cho v1.0.0 |
|---|---|
| [DS-09B](acceptance.md#ds-09b) | Chấp nhận lượt nghe NVDA trên Windows và kiểm tra tự động Forms, Grid trên WebKit. **Chưa thử VoiceOver trên Mac thật.** |
| [DS-11F](acceptance.md#ds-11f) | Chấp nhận hai lượt kiểm thử AI Codex độc lập dưới 15 phút mỗi lượt. |
| [DS-12E](field-checks.md#ds-12e) | Founder phê duyệt nghiệm thu cuối sau khi chấp nhận bằng chứng của hai mục trên. |

Việc hoàn tất backlog không chứng nhận toàn bộ WCAG 2.2 AA. [Ma trận trợ năng](wcag-22.md) vẫn ghi các giới hạn kiểm thử.

## Phân phối

- [Tag v1.0.0](https://github.com/tubatek/design-system/tree/v1.0.0) trỏ tới commit 6e04e2dd76213731d550ef9152d0647deec9f3a8.
- [Gói npm](https://www.npmjs.com/package/@tubatek/ui/v/1.0.0) khớp [SHA-256 đã duyệt](../.github/npm-release.sha256). [Workflow phát hành](https://github.com/tubatek/design-system/actions/runs/52732681841) đã hoàn tất.
- [Biên bản nghiệm thu](acceptance.md) ghi phạm vi Apache-2.0, kết quả cài sạch và kiểm tra jsDelivr. Xem [hướng dẫn tích hợp](distribution.md).
- Việc bổ sung hồ sơ không thay đổi tag, gói npm hay RC.
