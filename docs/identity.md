# Nguồn nhận diện TubaTek

## Phạm vi từ 0.4.0

- [Logo](../apps/lab/public/mark.svg) do trợ lý dựng bằng SVG cho TubaTek trong DS-01. Ba mảng tạo thành chữ T với gradient #8771FF đến #4831D3. [Minh họa nhiều lớp](../apps/lab/public/layers.svg) dùng cùng hình học. Founder duyệt logo và màu khi bắt đầu DS-02.
- [Bảng màu](../packages/tokens/foundations.json) được khai báo trực tiếp ở commit 281b8e4. Vai trò action dùng indigo-600 (#5B43E0) trên nền sáng và indigo-300 (#A9A0FF) trên nền tối. Indigo chỉ là tên dải màu. DS-04 giữ nguyên giá trị màu.
- [44 biểu tượng](../packages/icons/symbols.ts) tự dựng bằng đường SVG trên lưới 24 đơn vị. [Danh mục](../packages/icons/Icon.vue) giới thiệu 20 biểu tượng, phần còn lại phục vụ Lab. Dùng ký hiệu chung cho tác vụ quen thuộc. Không nhập gói hình ảnh từ bên ngoài.
- Font chữ dùng system-ui và ui-monospace. Hệ điều hành quyết định font thực tế, nên kết quả hiển thị có thể khác giữa các máy. Không phân phối file font kèm bản build.
- Các bản trước dùng Inter và Lucide. DS-04 đã gỡ hai phụ thuộc. Lịch sử Git giữ nguyên. Vue và công cụ phát triển vẫn là phần mềm bên thứ ba theo giấy phép tương ứng.

![Danh mục biểu tượng TubaTek](icons.png)

## Kiểm tra khi thay đổi

Lưu mã nguồn tài sản mới và mô tả cách tạo trong repo. Không đưa logo, bảng màu lấy từ hệ thống riêng, screenshot hoặc thư viện thiết kế của tổ chức khác vào nguồn nhận diện. Khi đổi logo hoặc màu chủ đạo, ghi nhận phê duyệt của founder. Có thể đối chiếu bản đầu bằng git diff 281b8e4 -- apps/lab/public/mark.svg packages/tokens/foundations.json.

Hồ sơ này mô tả quá trình tạo và kiểm tra nguồn trong dự án. Chưa tra cứu nhãn hiệu tương tự hoặc xác minh tính độc quyền trên thị trường.
