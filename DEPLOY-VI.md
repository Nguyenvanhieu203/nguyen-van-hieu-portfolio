# Hướng dẫn tự deploy

Website là static site, không cần backend, database, Node.js hay lệnh build.

## Chạy thử
Mở `index.html` trực tiếp bằng trình duyệt, hoặc chạy:
```bash
python -m http.server 8000
```
Truy cập `http://localhost:8000`.

## Deploy bằng Cloudflare Pages
1. Upload toàn bộ nội dung thư mục này lên một GitHub repository.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git.
3. Chọn repository.
4. Framework preset: None.
5. Build command: để trống.
6. Build output directory: `/`.
7. Deploy. Mỗi lần push commit mới, Cloudflare tự deploy lại.

## Deploy bằng GitHub Pages
1. Tạo repository public và upload toàn bộ file, đảm bảo `index.html` nằm ở root.
2. Settings → Pages → Deploy from a branch.
3. Chọn branch `main`, folder `/(root)`, Save.

## Chỉnh nội dung
Chỉnh file `data.js`. Các phần gồm thông tin cá nhân, kinh nghiệm VNPost, 5 dự án, vai trò, quy mô nhóm, công nghệ, trách nhiệm, thành tích, học vấn và liên hệ.
