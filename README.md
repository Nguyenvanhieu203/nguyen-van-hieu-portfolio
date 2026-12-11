# Nguyễn Văn Hiếu — Portfolio

Website tĩnh (HTML/CSS/JS thuần), song ngữ Việt/Anh, có chế độ sáng/tối, responsive.

## Chạy thử
Mở `index.html` bằng trình duyệt, hoặc chạy `python -m http.server 8000` rồi vào http://localhost:8000.

## Sửa nội dung
Toàn bộ nội dung nằm trong `data.js` (giới thiệu, kinh nghiệm, dự án, kỹ năng, học vấn, giải thưởng, liên hệ).
Văn bản giao diện (menu, nút) nằm trong biến `T` ở đầu `app.js`.

## Trang admin
Mở `admin.html` (sau khi deploy: `ten-mien-cua-ban/admin.html`) để sửa nội dung bằng form.

**Đăng nhập (chỉ cần làm 1 lần trên mỗi máy):** tạo GitHub fine-grained token tại
https://github.com/settings/personal-access-tokens/new. Chọn *Only select repositories* rồi chọn repo này, phần *Permissions → Contents* chọn **Read and write**. Sau đó dán token vào admin.

**Sửa và đăng:**
1. Sửa nội dung. Bản nháp tự lưu trong trình duyệt.
2. Bấm **Xem trước** để kiểm tra trên trang thật (`index.html?preview`).
3. Bấm **Lưu lên web** (Ctrl+S). Admin commit `data.js` lên GitHub (repo `Nguyenvanhieu203/nguyen-van-hieu-portfolio`, nhánh `master`), sau đó Cloudflare Pages / GitHub Pages tự deploy lại sau khoảng 1–2 phút.

Ai không có token thì không lưu được gì lên web. Muốn đổi repo hoặc nhánh, mở mục "Cấu hình repo" trong hộp đăng nhập.
Sau khi lưu từ admin, nhớ `git pull` trên máy trước khi sửa code để không bị xung đột.
Nút **Tải data.js** vẫn còn để bạn tải file về máy khi cần.

## Deploy
Xem `DEPLOY-VI.md`.

## Nguồn nội dung
Theo CV TopCV bản tiếng Việt (12/2026). Các mục CV còn để trống (TOEIC, tên thuật toán của hệ thống đạo văn) chưa đưa lên web; mô tả hệ thống PUD được viết ngắn dựa trên tên hệ thống.
