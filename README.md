# OCOP Vĩnh Long – Cổng Giới Thiệu & Kết Nối Giao Thương Đặc Sản Tỉnh Vĩnh Long

Website giới thiệu, tra cứu chứng nhận và kết nối giao thương các sản phẩm **OCOP (Chương trình Mỗi xã một sản phẩm)** tiêu biểu của **tỉnh Vĩnh Long**. Dự án được xây dựng theo kiến trúc **React + Tailwind CSS + Express/Serverless JSON**, cho phép quản trị viên cập nhật trực tiếp toàn bộ thông tin, giá bán và hình ảnh sản phẩm ngay trong tệp cấu hình JSON mà không cần chỉnh sửa mã nguồn giao diện.

---

## Mục lục

1. [Tính năng chính](#tính-năng-chính)
2. [Công nghệ sử dụng](#công-nghệ-sử-dụng)
3. [Tối ưu hiệu năng, Lazy Loading & SEO](#tối-ưu-hiệu-năng-lazy-loading--seo)
4. [Cấu trúc thư mục](#cấu-trúc-thư-mục)
5. [Hướng dẫn cập nhật sản phẩm & hình ảnh bằng JSON](#hướng-dẫn-cập-nhật-sản-phẩm--hình-ảnh-bằng-json)
6. [Đặc tả API Backend](#đặc-tả-api-backend)
7. [Cài đặt & Chạy trên máy cục bộ](#cài-đặt--chạy-trên-máy-cục-bộ)
8. [Triển khai (Deploy) lên Vercel](#triển-khai-deploy-lên-vercel)

---

## Tính năng chính

- **Danh mục 22+ sản phẩm OCOP đặc trưng Vĩnh Long** (hạng 3 sao, 4 sao và 5 sao) đến từ 8 đơn vị hành chính: *Thành phố Vĩnh Long, Thị xã Bình Minh, Huyện Bình Tân, Huyện Long Hồ, Huyện Mang Thít, Huyện Tam Bình, Huyện Trà Ôn, Huyện Vũng Liêm*.
- **Bộ lọc đa chiều theo thời gian thực**:
  - Lọc theo nhóm ngành hàng: *Trái cây đặc sản, Thực phẩm chế biến, Đồ uống & Thảo dược, Thủ công mỹ nghệ*.
  - Lọc theo địa phương sản xuất và hạng sao OCOP (3 sao, 4 sao, 5 sao).
  - Tìm kiếm tức thì theo tên sản phẩm, hợp tác xã/cơ sở sản xuất hoặc mã chứng nhận OCOP.
- **Chi tiết sản phẩm & Truy xuất nguồn gốc**: Hiển thị đầy đủ mã chứng nhận, năm công nhận, quy cách đóng gói, địa chỉ vùng nguyên liệu, hướng dẫn bảo quản và số điện thoại liên hệ trực tiếp với chủ thể OCOP.
- **Giỏ báo giá & Kết nối giao thương**: Cho phép đại lý, siêu thị hoặc khách hàng chọn nhiều sản phẩm, điều chỉnh số lượng và gửi yêu cầu báo giá kèm mã tham chiếu tự động (`#VL-XXXXXX`).
- **Tương thích mọi thiết bị di động**: Giao diện thiết kế ưu tiên di động (`mobile-first`), thanh điều hướng gọn gàng, bộ lọc cuộn ngang mượt mà trên màn hình nhỏ và kích thước nút bấm đạt chuẩn thao tác cảm ứng (`≥ 40–44px`).

---

## Công nghệ sử dụng

| Thành phần | Công nghệ |
| :--- | :--- |
| **Giao diện (Frontend)** | React 19, TypeScript, Tailwind CSS v4, Lucide React |
| **Công cụ đóng gói** | Vite 8 |
| **Máy chủ cục bộ (Local)** | Node.js, Express, `tsx` |
| **Triển khai Production** | Vercel Serverless Functions (`/api/*.ts`) + Static CDN (`dist/`) |
| **Nguồn dữ liệu** | Tệp cấu hình JSON (`data/ocop-products.json`) |

---

## Tối ưu hiệu năng, Lazy Loading & SEO

### 1. Kỹ thuật Lazy Loading đa tầng
- **Lazy Loading hình ảnh gốc trình duyệt**: Toàn bộ ảnh trong danh mục sản phẩm sử dụng thuộc tính `loading="lazy"` và `decoding="async"`. Riêng ảnh bìa Hero dùng `fetchPriority="high"` để tối ưu chỉ số LCP (*Largest Contentful Paint*).
- **Lazy Loading danh mục theo cuộn trang (`IntersectionObserver`)**: API `/api/ocop` trả về từng đợt `8 sản phẩm/lần`. Khi người dùng cuộn xuống cuối danh sách, `IntersectionObserver` tự động tải tiếp đợt sản phẩm kế tiếp (kèm nút *Tải thêm sản phẩm* dự phòng).
- **Code Splitting cấp thành phần (`React.lazy` + `Suspense`)**: Các thành phần nặng như `ProductDetailModal` và `InquiryDrawer` chỉ được tải mã JavaScript khi người dùng mở xem chi tiết hoặc giỏ báo giá.
- **Ảnh dự phòng an toàn (`ResilientImage`)**: Tự động hiển thị khung thay thế thẩm mỹ nếu đường dẫn ảnh bị lỗi hoặc đang chờ cập nhật.

### 2. Cấu trúc HTML ngữ nghĩa & Chuẩn SEO
- Sử dụng đúng các thẻ ngữ nghĩa HTML5: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, `<dl>/<dt>/<dd>`.
- Khai báo đầy đủ `<html lang="vi">`, thẻ `<title>`, `<meta name="description">`, `<meta name="keywords">`, OpenGraph (`og:locale="vi_VN"`, `og:title`, `og:description`, `og:image`) và Twitter Card trong `index.html`.
- Nhúng dữ liệu có cấu trúc **Schema.org JSON-LD** (`CollectionPage`, `Place`, `Organization`, `PostalAddress`) giúp công cụ tìm kiếm lập chỉ mục chính xác.

---

## Cấu trúc thư mục

```text
.
├── api/                         # Các API Endpoint chạy trên Vercel Serverless
│   ├── _lib/
│   │   └── ocop-data.ts         # Dịch vụ đọc/lọc JSON & lưu yêu cầu giao thương
│   ├── ocop/
│   │   └── [idOrSlug].ts        # GET /api/ocop/:idOrSlug
│   ├── inquiries.ts             # POST /api/inquiries
│   └── ocop.ts                  # GET /api/ocop
├── data/
│   └── ocop-products.json       # Tệp cấu hình trung tâm chứa toàn bộ thông tin & ảnh sản phẩm
├── public/
│   └── images/
│       └── ocop/                # Thư mục lưu toàn bộ ảnh sản phẩm (.jpg, .png, .webp, .svg)
├── src/
│   ├── components/
│   │   ├── Footer.tsx           # Chân trang thông tin liên hệ
│   │   ├── Header.tsx           # Thanh điều hướng cố định & menu di động
│   │   ├── HeritageSection.tsx  # Giới thiệu 4 vùng nguyên liệu & làng nghề Vĩnh Long
│   │   ├── HeroSection.tsx      # Khối mở đầu & thống kê tổng quan toàn tỉnh
│   │   ├── InquiryDrawer.tsx    # Ngăn kéo giỏ báo giá & biểu mẫu gửi yêu cầu
│   │   ├── ProductCard.tsx      # Thẻ hiển thị từng sản phẩm OCOP
│   │   ├── ProductCatalog.tsx   # Bộ lọc tìm kiếm & lưới sản phẩm có Lazy Loading
│   │   ├── ProductDetailModal.tsx # Hộp thoại xem chi tiết & truy xuất nguồn gốc
│   │   └── ResilientImage.tsx   # Thành phần ảnh hỗ trợ lazy loading & fallback
│   ├── types/
│   │   └── ocop.ts              # Định nghĩa kiểu TypeScript
│   ├── utils/
│   │   └── format.ts            # Định dạng tiền tệ VNĐ & nhãn sao OCOP
│   ├── App.tsx                  # Thành phần gốc của ứng dụng
│   ├── index.css                # Cấu hình Tailwind CSS v4 & font chữ
│   └── main.tsx                 # Điểm khởi chạy React
├── index.html                   # Trang HTML gốc kèm thẻ SEO & Schema.org
├── package.json                 # Khai báo thư viện & script chạy/build
├── server.ts                    # Máy chủ Express cho môi trường phát triển cục bộ
├── tsconfig.json                # Cấu hình TypeScript
├── vercel.json                  # Cấu hình build & Serverless Functions cho Vercel
└── vite.config.ts               # Cấu hình Vite
```

---

## Hướng dẫn cập nhật sản phẩm & hình ảnh bằng JSON

Mọi nội dung giới thiệu, danh mục, địa phương và danh sách sản phẩm đều nằm trong tệp **`data/ocop-products.json`**.

### Bước 1: Thêm hoặc thay thế hình ảnh
1. Chép tệp ảnh mới của bạn (khuyên dùng định dạng `.jpg`, `.webp` hoặc `.png`, tỷ lệ khung hình **4:3** như `800x600px` hoặc `1200x900px`) vào thư mục:
   ```text
   public/images/ocop/
   ```
   Ví dụ: `public/images/ocop/buoi-nam-roi-moi.jpg`.

### Bước 2: Chỉnh sửa tệp `data/ocop-products.json`
Mở `data/ocop-products.json` và cập nhật trường `"image"` hoặc chỉnh sửa thông tin sản phẩm tương ứng:

```json
{
  "id": "vl-23",
  "slug": "keo-dua-sap-vinh-long",
  "name": "Kẹo Dừa Sáp Thảo Mộc Vĩnh Long",
  "category": "Thực phẩm chế biến",
  "ocopStars": 4,
  "certCode": "OCOP-VL-4S-023",
  "certYear": 2025,
  "district": "Huyện Long Hồ",
  "producer": "Cơ sở Đặc Sản Miền Tây",
  "price": 95000,
  "unit": "hộp 300g",
  "weightOrSpec": "Hộp giấy 300g · Đóng gói riêng từng viên · Ít ngọt",
  "image": "/images/ocop/keo-dua-sap-vinh-long.jpg",
  "shortDesc": "Dẻo thơm béo ngậy từ cơm dừa sáp tuyển chọn kết hợp mạch nha truyền thống.",
  "description": "Mô tả chi tiết về quy trình sản xuất, nguyên liệu và giá trị đặc trưng của sản phẩm...",
  "origin": "Xã Thanh Đức, Huyện Long Hồ, Tỉnh Vĩnh Long",
  "storage": "Bảo quản nơi khô thoáng, tránh ánh nắng trực tiếp.",
  "phone": "0270 3855 123",
  "featured": false
}
```

### Giải thích các trường dữ liệu sản phẩm

| Trường | Kiểu dữ liệu | Ý nghĩa |
| :--- | :--- | :--- |
| `id` | `string` | Mã định danh duy nhất của sản phẩm (ví dụ: `"vl-01"`). |
| `slug` | `string` | Đường dẫn định danh không dấu dùng cho API chi tiết. |
| `name` | `string` | Tên sản phẩm OCOP hiển thị trên thẻ và trang chi tiết. |
| `category` | `string` | Phải khớp với một giá trị trong mảng `categories` ở đầu file JSON. |
| `ocopStars` | `3 \| 4 \| 5` | Hạng sao chứng nhận OCOP. |
| `certCode` | `string` | Mã hồ sơ/chứng nhận OCOP của sản phẩm. |
| `certYear` | `number` | Năm được cấp/tái công nhận chứng nhận OCOP. |
| `district` | `string` | Phải khớp với một địa phương trong mảng `districts` ở đầu file JSON. |
| `producer` | `string` | Tên hợp tác xã, doanh nghiệp hoặc hộ kinh doanh chủ thể OCOP. |
| `price` | `number` | Giá tham khảo tính theo VNĐ (ví dụ: `75000`). |
| `unit` | `string` | Đơn vị tính (ví dụ: `"kg"`, `"hộp 500g"`, `"chai 50ml"`). |
| `weightOrSpec` | `string` | Quy cách đóng gói và tiêu chuẩn chất lượng tóm tắt. |
| `image` | `string` | Đường dẫn ảnh trong `public/` (bắt đầu bằng `/images/ocop/...`). |
| `shortDesc` | `string` | Mô tả ngắn gọn hiển thị ngoài danh sách. |
| `description` | `string` | Mô tả đầy đủ hiển thị trong hộp thoại chi tiết. |
| `origin` | `string` | Địa chỉ cụ thể của vùng nguyên liệu/làng nghề. |
| `storage` | `string` | Hướng dẫn bảo quản và hạn sử dụng. |
| `phone` | `string` | Số điện thoại liên hệ trực tiếp với đơn vị sản xuất. |
| `featured` | `boolean` | Đánh dấu sản phẩm tiêu biểu (`true` / `false`). |

---

## Đặc tả API Backend

### 1. Lấy danh sách sản phẩm OCOP (có lọc & phân trang)
- **Endpoint**: `GET /api/ocop`
- **Query Params**:
  - `category`: Lọc theo nhóm sản phẩm (mặc định: tất cả).
  - `district`: Lọc theo huyện/thị/thành phố.
  - `stars`: Lọc theo hạng sao (`3`, `4`, `5`).
  - `q`: Từ khóa tìm kiếm.
  - `page`: Số trang cần tải (mặc định `1`).
  - `limit`: Số sản phẩm mỗi đợt (mặc định `8`, tối đa `50`).
- **Ví dụ**: `GET /api/ocop?category=Trái%20cây%20đặc%20sản&stars=5&page=1&limit=8`

### 2. Lấy chi tiết một sản phẩm
- **Endpoint**: `GET /api/ocop/:idOrSlug`
- **Ví dụ**: `GET /api/ocop/buoi-nam-roi-binh-minh`

### 3. Gửi yêu cầu báo giá / kết nối giao thương
- **Endpoint**: `POST /api/inquiries`
- **Body (JSON)**:
  ```json
  {
    "customerName": "Nguyễn Văn An",
    "phone": "0912345678",
    "email": "lienhe@donvi.vn",
    "organization": "Cửa hàng Đặc sản Miền Tây",
    "note": "Cần báo giá sỉ Bưởi Năm Roi số lượng 50kg",
    "items": [
      { "id": "vl-01", "quantity": 2 }
    ]
  }
  ```
- **Lưu ý lưu trữ**: Trên máy cục bộ, yêu cầu được ghi vào `data/inquiries.json`. Trên môi trường Vercel Serverless, dữ liệu tạm ghi tại `/tmp/inquiries.json` (nên kết nối thêm cơ sở dữ liệu hoặc webhook email nếu cần lưu trữ vĩnh viễn trên production).

---

## Cài đặt & Chạy trên máy cục bộ

**Yêu cầu hệ thống**: Node.js `>= 20.19` (hoặc `>= 22.x`) và npm.

1. **Cài đặt thư viện**:
   ```bash
   npm install
   ```

2. **Khởi chạy môi trường phát triển** (chạy đồng thời Express API + Vite ở cổng `3000`):
   ```bash
   npm run dev
   ```
   Truy cập trình duyệt tại: `http://localhost:3000`

3. **Kiểm tra kiểu dữ liệu TypeScript & Build thử bản phát hành**:
   ```bash
   npm run lint
   npm run build
   ```

---

## Triển khai (Deploy) lên Vercel

Dự án đã được cấu hình sẵn `vercel.json` và thư mục `api/` để chạy trực tiếp trên Vercel mà không cần máy chủ riêng.

### Cách 1: Deploy tự động qua GitHub + Vercel Dashboard
1. Đẩy toàn bộ mã nguồn lên kho lưu trữ GitHub/GitLab/Bitbucket:
   ```bash
   git add .
   git commit -m "Cap nhat du lieu va giao dien OCOP Vinh Long"
   git push origin main
   ```
2. Đăng nhập [Vercel](https://vercel.com), chọn **Add New → Project** và liên kết với repository vừa đẩy.
3. Giữ nguyên cấu hình Build mặc định (đã khớp với `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Nhấn **Deploy**.

### Cách 2: Deploy trực tiếp bằng Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

Sau khi triển khai, mỗi lần bạn thêm ảnh vào `public/images/ocop/`, sửa tệp `data/ocop-products.json` và đẩy lên nhánh `main`, Vercel sẽ tự động build lại và cập nhật website trong vài chục giây.
