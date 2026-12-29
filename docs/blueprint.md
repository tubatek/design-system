# TubaTek Design System · Blueprint

## Mục tiêu và phạm vi

Người dùng ERP phải nhận ra việc cần làm, đọc đúng số liệu và biết tác động trước khi xác nhận. Lập trình viên phải tái sử dụng được quyết định về giao diện giữa nhiều ứng dụng phát hành riêng. Tình huống kiểm chứng đầu tiên là một nhân viên xem hóa đơn, phân biệt chờ thu với quá hạn và ghi nhận thanh toán. Lab chỉ mô phỏng thay đổi trạng thái trong bộ nhớ.

| Lớp | Trách nhiệm | Thời điểm |
|---|---|---|
| Foundations | Giá trị cơ sở, vai trò giao diện, CSS và JSON độc lập framework | DS-01 |
| Design Lab | Tra cứu, thử tình huống, tải artifact, chỉ dẫn sử dụng | DS-01 và cập nhật mỗi sprint |
| Theme | Phạm vi theo container, logo và màu thương hiệu được duyệt, mật độ | DS-02 |
| Controls | Hành vi, bàn phím, thông báo, binding Vue | DS-03–04 |
| Enterprise UI | Grid, bố cục, mẫu nghiệp vụ và báo cáo | DS-05–08 |
| Integration | Kiểm tra tiếp cận, hợp đồng MFE, adapter và tooling | DS-09–11 |
| Sản phẩm | Speechy giữ API nghiệp vụ, phân quyền, dữ liệu, cấu hình riêng và hỗ trợ khách hàng | Repo sản phẩm |

TubaTek MFE quản lý vòng đời ứng dụng. Design System cung cấp giao diện và vẫn phải chạy độc lập khi thiếu runtime MFE. TubaTek ERP và Speechy là các ứng dụng tiêu thụ. Đề xuất mở mã nguồn token, controls, adapters và tài liệu chung sau DS-12. Loại trừ dữ liệu, cấu hình khách hàng, nhãn hiệu và quy trình riêng. Founder duyệt từng gói và giấy phép trước khi phát hành.

## Quy tắc thiết kế

1. Mỗi vùng có tiêu đề, trạng thái và một hành động chính nổi bật. Giữ bộ lọc khi quay về danh sách. Hiển thị lý do khi người dùng không thể thao tác.
2. Dùng biểu tượng T xếp lớp và indigo cho thương hiệu. Slate cho phân cấp thông tin. Teal, amber và rose biểu đạt trạng thái kèm nhãn. Không dùng màu làm tín hiệu duy nhất. Founder đã duyệt logo và màu chủ đạo.
3. Inter hỗ trợ chữ Việt trong Lab. Ưu tiên đơn vị rem, khoảng cách lưới 4px, số tabular cho tiền, căn phải cột số. Ghi rõ đơn vị và phân biệt giá trị trống với số 0. Thử chuỗi dài như “Điều chỉnh công nợ phải thu”.
4. Tách rõ trạng thái rỗng, đang tải, lỗi có thể thử lại và bị từ chối. Tác vụ phá hủy cần nêu đối tượng và hậu quả. Chỉ hiển thị thành công sau phản hồi nghiệp vụ trong sản phẩm thật.
5. Mục tiêu WCAG 2.2 AA từ sprint đầu. Kiểm tra tương phản, focus, thứ tự đọc, zoom, chạm và bàn phím từng thay đổi. DS-09 dành cho đánh giá toàn luồng và thiết bị hỗ trợ.

## Luồng kỹ thuật

`packages/tokens/foundations.json → scripts/tokens.mjs → dist/tokens → Lab và ứng dụng`

- Chỉ sửa nguồn JSON. Giá trị cơ sở như `--tt-color-indigo-600` được ánh xạ sang vai trò như `--tt-action`. Code sản phẩm dùng vai trò. Thêm token riêng của component khi có nhu cầu tùy biến độc lập được chứng minh trong hai tình huống.
- CSS cung cấp biến có tiền tố tt. JSON giữ tham chiếu và thang giá trị gốc. Font cần được đóng gói với ứng dụng. Không tải CSS ngoài theo giá trị nhập của người dùng.
- Shell nạp CSS một lần. Chọn theme bằng data-tt-theme trên từng vùng. Shadow DOM nhận biến kế thừa từ host. Tránh tự nạp lại bộ mặc định vào từng shadow root vì có thể ghi đè vai trò đang kế thừa.
- DS-02 kiểm tra override theo danh sách cho phép, kiểu giá trị và tương phản. Khi đổi tenant, xóa override, hủy tác vụ cũ và chỉ áp dụng phản hồi đúng phiên. CSS không cung cấp ranh giới bảo mật. Server sản phẩm phải xác thực quyền cho từng thao tác.
- DS-10 sẽ thỏa thuận major của theme giữa host và app, truyền snapshot chỉ đọc và hàm hủy đăng ký. Không giữ dữ liệu khách hàng trong event theme. Dọn style và listener khi unmount. Nếu major không khớp, dùng bản tương thích đã ghim hoặc dừng vùng lỗi.
- Lab chỉ dùng fixture và lưu tùy chọn ngôn ngữ, sáng/tối trên trình duyệt. Không đưa PII, khóa truy cập hay tài nguyên tenant vào fixture, telemetry, screenshot hoặc catalog MCP.

## Quy trình thay đổi và vận hành

Engineering (founder cùng trợ lý AI) ghi nhu cầu, ví dụ trước/sau, ảnh hai theme và tác động tới app tiêu thụ. Founder duyệt thay đổi thương hiệu, hợp đồng công khai và phát hành. Theo dõi tỷ lệ app dùng phiên bản hỗ trợ, lỗi truy cập còn mở, kích thước CSS sau nén và thời gian quickstart. Lập baseline khi có consumer đầu tiên. Chưa suy diễn chỉ số áp dụng từ Lab.

Sau v1, thêm token tương thích tăng minor, sửa lỗi tương thích tăng patch, đổi tên hoặc xóa vai trò tăng major. Đánh dấu deprecated trước ít nhất một minor, cung cấp alias và bảng chuyển đổi. Lưu artifact bất biến cùng checksum và lockfile. Thử một app trước, kiểm tra theme, focus và layout. Nếu sai thì khôi phục đồng bộ CSS và gói UI theo phiên bản đã ghim, chạy lại smoke test, ghi lỗi và ngừng mở rộng.

| Rủi ro | Cách phát hiện và xử lý |
|---|---|
| Sai khác giữa app | So ảnh cùng fixture ở 320, 768, 1440px, kiểm tra biến qua computed style |
| Màu khách hàng khó đọc | Từ chối cấu hình vi phạm tương phản và giữ theme chuẩn |
| Phụ thuộc framework | Smoke test CSS trong HTML thuần trước adapter |
| Quá tải một người | Ưu tiên P0, dời P1 và adapter ít dùng sau khi đo nhu cầu |
| Rò rỉ qua demo | Fixture tự tạo, kiểm tra request ra ngoài và rà secrets trước push |

Tham khảo cách tổ chức mẫu trang của [SAP Fiori](https://help.sap.com/docs/SAPUI5/d625376e710e40cb9d40e43e1b02933b/c0eec49db81a441e878f528c8f3d28de.html) và cách dùng [CSS custom properties trong Salesforce](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-custom-properties.html). TubaTek tự thiết kế tên biến, đồ họa và bố cục.
