# Lộ trình TubaTek Design System

Một sprint một tháng tính từ khi khởi động. Kế hoạch 12 tháng giả định một founder làm việc cùng AI. Đánh giá lại năng lực sau mỗi sprint. Nếu P0 chưa đạt thì dời mốc phụ thuộc. P1 có thể hoãn sau khi đánh giá tác động.

- Tháng 1–3 tạo bộ nền và gói Vue thử nghiệm.
- Tháng 4–6 hoàn thành biểu mẫu, bảng và khung ứng dụng bản alpha.
- Tháng 7–9 thử luồng ERP, báo cáo và kiểm tra tiếp cận bản beta.
- Tháng 10–12 tích hợp nhiều framework, thử RC và duyệt phát hành.

Tuần 1 chốt tình huống, rủi ro và ví dụ. Tuần 2 xây API và Lab. Tuần 3 tích hợp và kiểm thử. Tuần 4 demo, sửa lỗi, ghi quyết định và sắp lại backlog. Mỗi mục cần fixture, điều kiện đạt và người duyệt trước khi bắt đầu. Khi đóng cần bằng chứng test hoặc biên bản đánh giá, tài liệu và hướng dẫn hoàn tác nếu ảnh hưởng app. Xem [backlog CSV](backlog.csv) để nhập bảng tính. Dependency là điều kiện tối thiểu, từng sprint có thể thử trước bằng fixture.

## DS-01

**Nền tảng** · Xác lập nhận diện và kiểm thử token trong Lab.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-01A | Nguyên tắc | P0 | - | Có quy tắc phân cấp thông tin và ví dụ hóa đơn |
| DS-01B | Nhận diện | P0 | DS-01A | Founder duyệt biểu tượng và màu chủ đạo trên hai nền |
| DS-01C | Token | P0 | DS-01A | 102 tên CSS duy nhất và 18 vai trò đồng nhất hai mode |
| DS-01D | Xuất bản nội bộ | P0 | DS-01C | CSS và JSON khớp nguồn khi build sạch |
| DS-01E | Lab | P0 | DS-01D | Tìm và sao chép biến bằng bàn phím trên ba engine |
| DS-01F | Kiểm tra | P0 | DS-01E | Không tràn trang tại 320px và kiểm tra tương phản hai mode |

## DS-02

**Giao diện và bố cục** · Cô lập chủ đề theo vùng hiển thị.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-02A | Theme API | P0 | DS-01 | apply và reset trên hai vùng lồng nhau không đổi vùng anh em |
| DS-02B | White label | P0 | DS-01 | Chỉ nhận màu hợp lệ trong danh sách vai trò cho phép |
| DS-02C | Đổi tenant | P0 | DS-01 | Xóa override cũ khi chuyển A sang B kể cả khi tải A hoàn tất muộn |
| DS-02D | Biểu tượng | P1 | DS-01 | 20 icon có nhãn hoặc được ẩn khỏi trình đọc màn hình |
| DS-02E | Grid | P0 | DS-01 | Mẫu 4/8/12 cột tại 360/768/1440px không tràn |
| DS-02F | Mật độ | P0 | DS-01 | Hai mức compact và comfortable giữ focus khi chuyển |

## DS-03

**Thành phần cơ bản** · Đóng gói thành phần dùng chung đầu tiên.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-03A | Button | P0 | DS-02 | Enter và Space kích hoạt một lần và loading chặn nhấn lặp |
| DS-03B | Link | P0 | DS-02 | Điều hướng với bàn phím và phân biệt liên kết ngoài |
| DS-03C | Badge | P0 | DS-02 | Bốn trạng thái có nhãn chữ ngoài màu |
| DS-03D | Dialog | P0 | DS-02 | Giữ focus trong hộp thoại và trả focus khi đóng |
| DS-03E | Toast | P0 | DS-02 | Thông báo được đọc một lần và có nút đóng |
| DS-03F | Đóng gói | P0 | DS-02 | App Vue trống import từng control không phụ thuộc Lab |

## DS-04

**Biểu mẫu** · Hoàn tất luồng nhập liệu và sửa lỗi.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-04A | Field | P0 | DS-03 | Label và lỗi liên kết đúng với id khi lặp trường |
| DS-04B | Select | P0 | DS-03 | Tìm tiếng Việt và chọn bằng phím rồi Escape |
| DS-04C | Số tiền | P0 | DS-03 | Nhập VND và USD không mất phần thập phân hợp lệ |
| DS-04D | Ngày | P0 | DS-03 | Ngày nghiệp vụ giữ nguyên tại UTC và UTC+7 |
| DS-04E | Validation | P0 | DS-03 | Chỉ dùng kết quả kiểm tra bất đồng bộ mới nhất |
| DS-04F | Form khách hàng | P0 | DS-03 | Submit lỗi focus trường đầu và sửa giữ giá trị còn lại |

## DS-05

**Bảng dữ liệu** · Thao tác trên danh sách lớn.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-05A | Cột | P0 | DS-04 | Số căn phải và tiêu đề có tên truy cập |
| DS-05B | Sắp xếp | P0 | DS-04 | Sort ổn định bao gồm giá trị rỗng |
| DS-05C | Lọc | P0 | DS-04 | Reset trả đúng tập gốc và bỏ phản hồi cũ |
| DS-05D | Phân trang | P0 | DS-04 | Đổi trang không mất lựa chọn theo khóa |
| DS-05E | Ảo hóa | P1 | DS-04 | 10000 dòng giả lập và dưới 150 dòng DOM |
| DS-05F | Bàn phím | P0 | DS-04 | Đi từ ô đầu tới cuối và trả focus sau chỉnh sửa |

## DS-06

**Khung ứng dụng** · Chuẩn hóa điều hướng nhiều ứng dụng.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-06A | Shell | P0 | DS-05 | Skip link tới main và chỉ một landmark chính |
| DS-06B | Menu | P0 | DS-05 | Đóng drawer bằng Escape rồi trả focus |
| DS-06C | Breadcrumb | P0 | DS-05 | Deep link và Back giữ đúng cấp đang chọn |
| DS-06D | Workspace | P0 | DS-05 | Chuyển tổ chức xóa lựa chọn và thông báo cũ |
| DS-06E | Phân quyền | P0 | DS-05 | Ẩn mục bị cấm và mô phỏng phản hồi 403 an toàn |
| DS-06F | Lỗi app | P0 | DS-05 | Một vùng lỗi có retry và menu còn hoạt động |

## DS-07

**Mẫu nghiệp vụ** · Ghép các luồng ERP trên dữ liệu giả.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-07A | Danh sách | P0 | DS-06 | Có mẫu đang tải trống lỗi và có dữ liệu |
| DS-07B | Chi tiết | P0 | DS-06 | Mở từ danh sách rồi quay lại giữ bộ lọc |
| DS-07C | Chứng từ | P0 | DS-06 | Tổng dòng khớp tổng hóa đơn trên ba bộ fixture |
| DS-07D | Phê duyệt | P0 | DS-06 | Hủy xác nhận không làm đổi trạng thái |
| DS-07E | Wizard | P0 | DS-06 | Quay lại bước trước giữ nháp trong phiên |
| DS-07F | Ứng dụng mẫu | P0 | DS-06 | Demo khách hàng đến hóa đơn chạy offline sau khi tải |

## DS-08

**Phân tích** · Đọc báo cáo và truy ngược số liệu.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-08A | KPI | P0 | DS-07 | Phân biệt số không thiếu dữ liệu và kỳ so sánh |
| DS-08B | Đồ thị | P0 | DS-07 | Cột và đường có bảng tương đương |
| DS-08C | Bộ lọc kỳ | P0 | DS-07 | Đổi kỳ cập nhật đồng bộ thẻ và bảng |
| DS-08D | Drill down | P0 | DS-07 | Tổng chi tiết bằng KPI được chọn |
| DS-08E | Export | P0 | DS-07 | CSV vô hiệu hóa công thức trong dữ liệu nhập |
| DS-08F | In | P1 | DS-07 | PDF qua trình duyệt giữ tiêu đề và đơn vị trên A4 |

## DS-09

**Tiếp cận và bản địa hóa** · Đánh giá WCAG 2.2 AA và đa ngôn ngữ.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-09A | Ma trận AA | P0 | DS-08 | Mỗi mục áp dụng có bằng chứng hoặc lỗi được ghi |
| DS-09B | Đọc màn hình | P0 | DS-08 | Founder duyệt NVDA và WebKit cho v1.0.0. Chưa thử VoiceOver trên Mac thật |
| DS-09C | Reflow | P0 | DS-08 | 320px và zoom 400% chỉ bảng cuộn ngang nội bộ |
| DS-09D | Ngôn ngữ | P0 | DS-08 | VI và EN không thiếu khóa và chuỗi dài không che nút |
| DS-09E | RTL | P0 | DS-08 | Kiểm tra thứ tự tab và icon định hướng trong mẫu RTL |
| DS-09F | Chuyển động | P0 | DS-08 | Reduced motion và forced colors vẫn nhận ra focus |

## DS-10

**Tích hợp MFE** · Dùng chung token qua ranh giới ứng dụng.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-10A | Hợp đồng host | P0 | DS-09 | Host công bố phiên bản theme và từ chối major lạ |
| DS-10B | Vue | P0 | DS-09 | Mount và unmount 100 lần không tích lũy listener |
| DS-10C | Web Components | P0 | DS-09 | Shadow root nhận vai trò đúng và reset được |
| DS-10D | React | P0 | DS-09 | Strict Mode không đăng ký sự kiện trùng |
| DS-10E | Nhiều app | P0 | DS-09 | Hai app chạy song song đổi theme độc lập |
| DS-10F | Rollback | P0 | DS-09 | Thay bản adapter trước mà shell còn điều hướng được |

## DS-11

**Công cụ phát triển** · Giảm thời gian tích hợp và tra cứu API.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-11A | Portal | P0 | DS-10 | Mỗi component có API ví dụ lỗi và hướng dẫn bàn phím |
| DS-11B | CLI | P0 | DS-10 | Tạo app mẫu build được từ thư mục trống |
| DS-11C | Kiểm tra lệch chuẩn | P0 | DS-10 | Fixture dùng biến sai trả mã lỗi khác 0 |
| DS-11D | MCP | P0 | DS-10 | Chỉ đọc catalog phiên bản đã duyệt và từ chối đường dẫn ngoài |
| DS-11E | AI | P1 | DS-10 | 20 yêu cầu mẫu không sinh tên token ngoài catalog đã chọn |
| DS-11F | Quickstart | P0 | DS-10 | Hai phiên Codex độc lập chạy ví dụ trong 15 phút mỗi lượt theo phê duyệt v1.0.0 |

## DS-12

**Phát hành ổn định** · Thẩm định v1.0 và phạm vi mở mã nguồn.

| ID | Công việc | Ưu tiên | Phụ thuộc | Nghiệm thu |
|---|---|---|---|---|
| DS-12A | Đóng băng API | P0 | DS-11 | Diff so với RC không có breaking change chưa duyệt |
| DS-12B | Chuỗi cung ứng | P0 | DS-11 | SBOM gắn phiên bản và checksum từng gói |
| DS-12C | Pháp lý | P0 | DS-11 | Kiểm kê quyền mã font icon logo và phạm vi phân phối |
| DS-12D | Diễn tập | P0 | DS-11 | Cài sạch RC rồi quay lại bản trước từ artifact lưu |
| DS-12E | Nghiệm thu | P0 | DS-11 | Không còn P0 mở và founder phê duyệt nghiệm thu v1.0.0 |
| DS-12F | Phát hành | P0 | DS-12E | Chỉ publish gói trong danh sách duyệt và smoke test cài mới |
