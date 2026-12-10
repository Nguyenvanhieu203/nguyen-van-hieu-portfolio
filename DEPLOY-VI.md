# Hướng dẫn tự deploy website Nguyễn Văn Hiếu

Website là static site (HTML/CSS/JavaScript thuần), không cần backend, database, build command hay cài Node.js.

## 1. Xem website trên máy

1. Giải nén `nguyen-van-hieu-portfolio.zip`.
2. Mở thư mục `hieu-portfolio`.
3. Cách nhanh: mở `index.html` bằng Chrome/Edge.
4. Nếu muốn chạy local server ổn định, mở terminal tại thư mục và chạy:

```bash
python -m http.server 8000
```

Mở `http://localhost:8000`.

## 2. Deploy miễn phí bằng GitHub Pages

1. Đăng nhập GitHub và tạo repository mới, ví dụ `hieu-portfolio`.
2. Chọn Public (GitHub Pages miễn phí cho public repository).
3. Upload toàn bộ nội dung trong thư mục `hieu-portfolio` lên root repository. Đảm bảo `index.html` nằm ngay ở root.
4. Vào **Settings → Pages**.
5. Trong **Build and deployment**, chọn **Deploy from a branch**.
6. Chọn branch `main`, folder `/ (root)`, rồi Save.
7. Chờ GitHub Actions hoàn tất. Website sẽ có URL dạng `https://<username>.github.io/hieu-portfolio/`.

Mỗi lần sửa file và push lên branch `main`, GitHub Pages tự cập nhật website.

## 3. Deploy bằng Cloudflare Pages

1. Đăng nhập Cloudflare.
2. Mở **Workers & Pages → Create → Pages → Connect to Git**.
3. Chọn GitHub repository vừa tạo.
4. Framework preset: **None**.
5. Build command: để trống.
6. Build output directory: `/` (root).
7. Nhấn **Save and Deploy**.

Cloudflare sẽ cấp URL dạng `https://<project-name>.pages.dev`. Mỗi lần push commit mới, website tự deploy lại.

## 4. Chỉnh sửa nội dung

Mở `data.js`. Đây là file dữ liệu chính:
- `name`, `role`, `tagline`, `location`
- `email`, `phone`
- `experience`
- `projects`
- `skills`
- `education`, `achievement`
- `social.github`, `social.linkedin`

Để thêm GitHub/LinkedIn, sửa:

```js
social: {
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-profile"
}
```

Lưu ý: email và số điện thoại hiện được hiển thị công khai theo xác nhận của bạn. Nếu muốn ẩn một trong hai, sửa phần tạo `contactLinks` trong `app.js`.

## 5. Gắn domain riêng sau này

Khi đã mua domain (ví dụ `nguyenvanhieu.cv`), vào phần Custom domains của GitHub Pages hoặc Cloudflare Pages và làm theo hướng dẫn DNS mà nền tảng cung cấp. Chỉ cập nhật DNS sau khi đã tạo project hosting; không tự đoán record DNS.

## 6. Cập nhật website bằng AI trong tương lai

Bạn có thể gửi lại source ZIP hoặc kết nối repository qua một công cụ GitHub được hỗ trợ, rồi yêu cầu thay đổi nội dung/giao diện. Hiện tại website chưa được kết nối tự động với GitHub hay Ola.cv.
