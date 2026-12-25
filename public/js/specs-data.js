// ===================================================================
// BẢNG DỮ LIỆU QUY CÁCH SẢN PHẨM - XƯỞNG NHỰA PHƯƠNG NGỌC
// ===================================================================
// HƯỚNG DẪN CẬP NHẬT:
// 1. Sửa trực tiếp file này (public/js/specs-data.js).
// 2. Có thể cập nhật priceNote khi muốn hiển thị khoảng giá tham khảo
//    (mặc định: "Báo giá sỉ qua Zalo").
// 3. Push lên nhánh main -> Cloudflare Workers (wrangler.jsonc) tự động triển khai.
// ===================================================================

const DEFAULT_SPECS_DATA = [
  {
    id: 1,
    name: "Túi lưới đựng bưởi da xanh, bưởi 5 roi",
    length: "35cm - 40cm (tùy chỉnh theo lô)",
    colors: ["Vàng", "Xanh lá", "Đỏ", "Màu theo yêu cầu"],
    capacity: "1.5kg - 3.5kg / trái",
    application: "Bưởi da xanh, bưởi năm roi, dưa hấu mini",
    packaging: "Đóng bao lớn theo kg (Bán sỉ SLL)",
    priceNote: "Từ 60.000đ/kg (Sỉ theo kg – Tùy quy cách & SL)"
  },
  {
    id: 2,
    name: "Túi lưới đựng cam, quýt, chanh",
    length: "30cm - 35cm",
    colors: ["Vàng", "Xanh lá", "Màu theo yêu cầu"],
    capacity: "1kg - 2.5kg",
    application: "Cam sành, chanh không hạt, quýt đường, cà chua",
    packaging: "Đóng bao lớn theo kg (Bán sỉ SLL)",
    priceNote: "Từ 60.000đ/kg (Sỉ theo kg – Tùy quy cách & SL)"
  },
  {
    id: 3,
    name: "Túi lưới đựng hành tỏi, hạt giống",
    length: "25cm - 30cm",
    colors: ["Đỏ", "Trắng", "Màu theo yêu cầu"],
    capacity: "0.5kg - 1.5kg",
    application: "Hành tím, tỏi Lý Sơn, củ dền, gừng, hạt giống",
    packaging: "Đóng bao lớn theo kg (Bán sỉ SLL)",
    priceNote: "Từ 60.000đ/kg (Sỉ theo kg – Tùy quy cách & SL)"
  },
  {
    id: 4,
    name: "Túi đựng phân tan chậm cho hoa lan",
    length: "15cm - 20cm",
    colors: ["Trắng", "Xanh lá", "Màu theo yêu cầu"],
    capacity: "50g - 250g phân bón",
    application: "Phân chì, phân trùn quế, phân bón tan chậm phong lan",
    packaging: "Đóng bao lớn theo kg (Bán sỉ SLL)",
    priceNote: "Từ 60.000đ/kg (Sỉ theo kg – Tùy quy cách & SL)"
  },
  {
    id: 5,
    name: "Ống lưới mắt cáo bọc dưa & trái cây",
    length: "Cắt 20cm - 30cm hoặc cuộn theo kg",
    colors: ["Vàng", "Trắng", "Màu theo yêu cầu"],
    capacity: "Co giãn đàn hồi ôm thân quả",
    application: "Dưa lưới, đu đủ, xoài cát Hòa Lộc, thanh long",
    packaging: "Bán sỉ theo kg hoặc kiện cuộn lớn",
    priceNote: "Từ 60.000đ/kg (Sỉ theo kg – Tùy quy cách & SL)"
  },
  {
    id: 6,
    name: "Bộ khóa gút & quai xách nhựa túi lưới",
    length: "Chuẩn khớp các loại túi lưới",
    colors: ["Vàng", "Xanh lá", "Đỏ", "Màu theo yêu cầu"],
    capacity: "Khóa răng cưa chịu giật đến 5kg",
    application: "Khóa gút định hình túi & làm quai xách tiện lợi",
    packaging: "Đóng bao lớn cân theo kg (Bán sỉ SLL)",
    priceNote: "Từ 55.000đ/kg (Sỉ theo kg – Báo giá theo SL qua Zalo)"
  }
];
