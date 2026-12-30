# @tubatek/ui · npm và CDN

Repo tubatek/design-system tạo một gói npm ở mốc 1.0.0. Các đường dẫn react, vue-adapter, elements, mfe và style.css là subpath của cùng gói. Không publish workspace gốc. uiVersion xác định phiên bản phân phối, còn version ở gốc và lockfile giữ mốc dựng RC cũ. Không sửa các tệp trong packages/release và docs/rc.

## Dùng sau khi phát hành

Kiểm tra [GitHub Releases](https://github.com/tubatek/design-system/releases) và [npm](https://www.npmjs.com/package/@tubatek/ui) trước khi sử dụng. Ví dụ chỉ hoạt động sau khi kênh tương ứng đã có bản 1.0.0.

~~~sh
npm install @tubatek/ui@1.0.0 vue@^3.5
~~~

Xem [ví dụ Vue](../packages/ui/README.md). Với jsDelivr, giữ nguyên phiên bản trong đường dẫn. Module ESM dùng Vue do ứng dụng cung cấp. Adapter React cần thêm ánh xạ cho react, react-dom và react-dom/client khi tải trực tiếp bằng trình duyệt.

~~~html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/tubatek/design-system@v1.0.0/cdn/style.css">
<script type="importmap">
{"imports":{"vue":"https://cdn.jsdelivr.net/npm/vue@3.5.48/dist/vue.esm-browser.prod.js"}}
</script>
<main id="app"></main>
<script type="module">
import {createApp, h, ref} from 'vue'
import {TtButton} from 'https://cdn.jsdelivr.net/gh/tubatek/design-system@v1.0.0/cdn/index.js'
const count = ref(0)
createApp({render: () => h(TtButton, {onClick: () => count.value++}, () => 'Count ' + count.value)}).mount('#app')
</script>
~~~

## Kiểm tra trước phát hành

Dùng Node 24.11.1 và npm 11.18.0 từ gốc repo.

~~~sh
npm ci --ignore-scripts
npx playwright install --with-deps chromium firefox webkit
npm run verify
npm publish ./dist/release/tubatek-ui-1.0.0.tgz --dry-run --offline --ignore-scripts --access public --registry=https://registry.npmjs.org/
~~~

Lệnh verify kiểm tra RC, API, rollback, gói npm, adapter, CDN mô phỏng, trình duyệt, trợ năng tự động và audit. Gói dưới dist/release phải khớp .github/npm-release.sha256. Các file CDN phải trùng từng byte với tarball. Để cập nhật sau thay đổi có chủ đích, chạy npm run build, npm run rc, npm run prepare:ui rồi kiểm tra diff, chạy lại verify và duyệt lại hash. Không tự cập nhật hash trong CI.

## Quy trình duyệt

1. Push hoặc PR vào main chỉ kiểm tra. Hoàn tất nghiệm thu, duyệt quyền, commit và SHA-256 của tarball cuối. Không đưa hồ sơ cá nhân vào repo. Kiểm tra quyền quản lý scope và tình trạng phiên bản trên npm. Cấu hình [Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) cho owner tubatek, repo design-system, workflow npm-publish.yml, environment npm-public. Xác minh khả năng thiết lập gói mới trước khi tạo tag. Nếu npm chưa cho cấu hình lần đầu, dừng và thống nhất cách khởi tạo với chủ scope. Không gửi token qua chat.
2. Mở [workflow](https://github.com/tubatek/design-system/actions/workflows/npm-publish.yml) trên main. Để trống cả hai ô nếu chỉ kiểm tra. Khi được phép phát hành, nhập release_tag bằng v1.0.0 và approved_sha256 bằng 64 ký tự từ .github/npm-release.sha256 đã duyệt.
3. Người duyệt release-public kiểm tra commit, log và tarball trước khi cho tạo GitHub Release và tag. Tag này là nguồn CDN. Không di chuyển tag đã tồn tại. Nếu jsDelivr chưa đồng bộ, chạy lại job thất bại sau khi kiểm tra nguyên nhân. Không tạo lại gói dưới cùng tag.
4. Sau khi xác minh nội dung jsDelivr và thử trình duyệt, duyệt npm-public riêng để dùng OIDC publish đúng tarball với provenance và tag latest. Job registry không có quyền ghi, tải lại ẩn danh, so SHA-256, integrity SHA-512, cài sạch và thử các entry. Chỉ ghi nhận phát hành thành công khi kênh thực tế đã qua kiểm tra.
5. Khi có lỗi, giữ ứng dụng ở bản đã xác minh. Không ghi đè phiên bản npm hoặc tag đã công bố. Kiểm tra trạng thái từng kênh trước khi chạy lại job thất bại. Với lỗi trong mã đã phát hành, chuẩn bị phiên bản vá mới.
