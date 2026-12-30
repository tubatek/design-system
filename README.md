# TubaTek Design System

Mã nguồn mở theo [Apache-2.0](LICENSE). Xem [phạm vi và thương hiệu](NOTICE) và [thành phần bên thứ ba](THIRD_PARTY.md).

Gói [@tubatek/ui 1.0.0](https://www.npmjs.com/package/@tubatek/ui/v/1.0.0) gồm các component Vue, token và adapter. Xem [hướng dẫn npm và CDN](docs/distribution.md) cùng [các phiên bản đã phát hành](https://github.com/tubatek/design-system/releases). Các tài liệu RC dưới đây ghi lại mốc thử nghiệm trước khi mở mã nguồn.

[Blueprint](docs/blueprint.md) · [Roadmap 12 tháng](docs/roadmap.md) · [Backlog 72 mục](docs/backlog.csv) · [Nghiệm thu DS-01](docs/ds-01.md) · [Giao diện mobile](docs/mobile.png)

[Nghiệm thu 72/72 mục](docs/release-review.md) · [Bằng chứng và giới hạn kiểm thử](docs/acceptance.md) · [DS-12 · Release Candidate](docs/ds-12.md) · [Hồ sơ trình đọc màn hình](docs/assistive.md) · [SBOM](docs/rc/build.cdx.json)

[DS-11 hướng dẫn CLI, MCP và AI](docs/ds-11.md) · [Developer Portal](http://127.0.0.1:4186/#portal)

[DS-10 và API tích hợp](docs/ds-10.md) · [Vue, React và Web Components](http://127.0.0.1:4186/#integration)

[DS-09 và API ngôn ngữ](docs/ds-09.md) · [Trợ năng](http://127.0.0.1:4186/#access) · [Ma trận WCAG](docs/wcag-22.md)

[DS-08 và API biểu đồ](docs/ds-08.md) · [Dashboard](http://127.0.0.1:4186/#analytics)

[DS-07 và API mẫu nghiệp vụ](docs/ds-07.md) · [Hóa đơn bán hàng](http://127.0.0.1:4186/#business)

[DS-06 và API App Shell](docs/ds-06.md) · [Khung ứng dụng](http://127.0.0.1:4186/#shell)

[DS-05 và API Data Grid](docs/ds-05.md) · [Bảng 10.000 hóa đơn](http://127.0.0.1:4186/#grid)

[DS-04](docs/ds-04.md) · [Biểu mẫu](http://127.0.0.1:4186/#forms) · [Nguồn nhận diện](docs/identity.md)

[Core UI và hướng dẫn cài đặt](docs/ds-03.md) · [Core components](http://127.0.0.1:4186/#core)

[DS-02 và API](docs/ds-02.md) · [Theme Studio](http://127.0.0.1:4186/#theme) · [Icons](http://127.0.0.1:4186/#icons) · [Layout](http://127.0.0.1:4186/#layout)

![TubaTek Design Lab](docs/lab.png)

## Chạy Lab

Dùng Node 22.12+ hoặc Node 24 và npm. Từ thư mục repo chạy

```sh
npm ci
npm run dev
```

Mở [Design Lab](http://127.0.0.1:4186/). Chọn VI để chuyển sang tiếng Việt. Dùng Ctrl K hoặc Cmd K tìm indigo-600 và Enter để mở kết quả. Nhấn vào token để sao chép biến. Xem Playground để thử hóa đơn.

## Dùng token trong app

Chạy `npm run tokens` rồi sao chép dist/tokens/tokens.css vào thư mục phục vụ trang HTML. JSON đi kèm giữ cấu trúc nguồn để dùng với tooling. Dùng font hệ thống.

```html
<link rel="stylesheet" href="./tokens.css">
<section data-tt-theme="dark" style="background:var(--tt-surface);color:var(--tt-ink);padding:var(--tt-space-4);font:var(--tt-type-body)">
  Hóa đơn đang chờ thu
</section>
```

Sau khi sửa foundations.json hãy chạy lại lệnh sinh token và tải lại Lab. Không commit file sinh tự động.

## Kiểm thử

```sh
npx playwright install chromium firefox webkit
npm run verify
```

Lệnh verify build ứng dụng tĩnh vào dist/lab, chạy test trên cổng 4187 trên Windows hoặc 4188 trên Linux và audit dependency. Để xem bản build riêng dùng npm run preview khi test đã dừng. Lệnh verify không phát hành. Quy trình phát hành riêng được mô tả trong [hướng dẫn phân phối](docs/distribution.md). Gói bên thứ ba giữ giấy phép riêng, gồm Vue. Rà soát và đóng gói thông báo bản quyền trước khi phân phối.
