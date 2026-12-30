# WEBSITE XƯỞNG NHỰA PHƯƠNG NGỌC

Trang web tĩnh 7 trang chuẩn SEO giới thiệu sản phẩm và nhận báo giá sỉ cho **Xưởng Nhựa Phương Ngọc** (`https://tuiluoipn.com`), triển khai trực tiếp trên **Cloudflare Workers Static Assets** (`wrangler.jsonc` → thư mục xuất bản: `public/`).

---

## 📍 THÔNG TIN HIỂN THỊ TRÊN WEBSITE
- **Tên cơ sở:** Xưởng Nhựa Phương Ngọc
- **Địa chỉ xưởng:** 711 Lê Đình Chi, Ấp 14, Xã Bình Lợi, TP. Hồ Chí Minh
- **Hotline & Zalo:** **0909 040 288**
- **Phương thức bán hàng:** **Chuyên bán sỉ số lượng lớn theo kg (KHÔNG BÁN LẺ)**.
- **Phương thức vận chuyển:** **Gửi hàng qua chành xe, xe tải liên tỉnh toàn quốc (KHÔNG GỬI BƯU ĐIỆN)**.
- **3 Dòng sản phẩm chủ lực:**
  1. **Túi Lưới Trái Cây & Nông Sản** (Đựng bưởi da xanh, cam, quýt, dưa, hành tỏi, lan...)
  2. **Ống Lưới Mắt Cáo Bọc Trái Cây** (Bọc dưa lưới, xoài, đu đủ, thanh long chống dập trầy)
  3. **Bộ Nút Khóa Rút & Quai Xách Nhựa** (Nút chụp kẹp đáy + quai rút khóa răng cưa dẻo dai)
- **Kết nối Zalo có nút sao chép dự phòng:** Popup Zalo hiển thị rõ số **0909 040 288**, nút gọi trực tiếp, nút mở Zalo kèm tin nhắn, nút **Sao chép nội dung báo giá** 1 chạm (khi có chọn sản phẩm/báo giá) và nút sao chép số điện thoại.
- **Pháp lý tại chân trang (Footer):**
  > *Đã đăng ký kinh doanh đầy đủ • Mã số ĐKKD: 082167000400*

---

## 🛠️ QUY TRÌNH CẬP NHẬT QUY CÁCH & TRIỂN KHAI (CLOUDFLARE WORKERS)

Website sử dụng kiến trúc tĩnh thuần (không trang admin, không `localStorage`). Mọi dữ liệu bảng quy cách và danh sách sản phẩm trong mục báo giá đều lấy trực tiếp từ một nguồn duy nhất: `public/js/specs-data.js`.

1. Mở file `public/js/specs-data.js` và chỉnh sửa các mục trong `DEFAULT_SPECS_DATA` (tên, kích thước, màu sắc, tải trọng, ứng dụng, đóng gói, hoặc `priceNote` — giá sỉ tham khảo `Từ 55.000đ/kg` cho nút khóa và `Từ 60.000đ/kg` cho túi lưới & ống lưới).
2. Khi cập nhật cấu hình SEO hoặc tên miền trong `site.config.json`, chạy `python -B scripts/sync_seo.py` và kiểm tra bằng `python -B scripts/audit_seo.py`.
3. Commit và push thay đổi lên nhánh `main` trên GitHub để Cloudflare Workers triển khai lại thư mục `public/` cho `https://tuiluoipn.com`.

---

## 📁 CẤU TRÚC THƯ MỤC DỰ ÁN
```
D:\antigrav\xuong-nhua-phuong-ngoc\
├── README.md                         # Hướng dẫn dự án (không public)
├── GEMINI.md                         # Quy tắc dự án (không public)
├── STATE.md                          # Trạng thái & danh sách việc trước khi go-live (không public)
├── MOBILE_PROMPTS.md                 # Lệnh nhanh cho Antigravity Mobile (không public)
├── HANDOFF_NOTE.md                   # Ghi chú bàn giao phiên (không public)
├── wrangler.jsonc                    # Cấu hình Cloudflare Workers Static Assets
├── site.config.json                  # Cấu hình SEO & tên miền tập trung (https://tuiluoipn.com)
├── scripts/                          # sync_seo.py, audit_seo.py, map_repo.py
├── .gitignore
├── .geminiignore
├── .antigravityignore
└── public/                           # Thư mục triển khai Cloudflare Workers Static Assets
    ├── index.html                    # Trang chủ bán hàng sỉ chính
    ├── tui-luoi-nhua-dung-thuc-pham/ # Trang SEO sản phẩm (và 5 trang con clean-URL khác)
    ├── _headers                      # Security & Cache-Control headers
    ├── robots.txt                    # Cấu hình bot tìm kiếm
    ├── sitemap.xml                   # Sơ đồ trang web
    ├── css/
    │   └── style.css                 # Giao diện & responsive
    ├── js/
    │   ├── specs-data.js             # Nguồn dữ liệu quy cách duy nhất
    │   └── main.js                   # Render bảng, bộ chọn báo giá & modal Zalo
    └── assets/
        └── images/
            ├── tui-luoi-kem-khoa.jpg
            ├── tui-luoi-nhieu-mau.jpg
            └── luoi-boc-trai-cay.jpg
```
