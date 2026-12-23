/**
 * ============================================================
 *  CẤU HÌNH NỘI DUNG WEB SINH NHẬT BẢO ANH
 *  Bạn chỉ cần chỉnh sửa lời chúc hoặc thêm ảnh ở file này!
 * ============================================================
 */
window.BIRTHDAY_CONFIG = {
  recipientName: "Bảo Anh",
  senderName: "anh iu",
  birthdayDate: "24 · 12 · 2007",
  tagline: "Đêm Giáng Sinh có một ngôi sao đặc biệt ra đời",
  heroSubtitle:
    "Món quà nhỏ lưu giữ những khoảnh khắc xinh đẹp nhất của em — từ anh iu gửi tới Bảo Anh.",

  // Nếu muốn dùng file nhạc .mp3 riêng (vd đặt tại "audio/noel.mp3"), điền đường dẫn vào đây.
  // Để trống "" sẽ tự phát hộp nhạc Happy Birthday + Noel.
  customAudioUrl: "",

  // LỜI CHÚC SINH NHẬT — Bạn có thể sửa nội dung bên dưới bất cứ lúc nào!
  letter: {
    salutation: "",
    paragraphs: [
      "nhìn qa a"
    ],
    closing: "",
    signature: "",
    dateStamp: ""
  },

  // DANH SÁCH 19 ẢNH POLAROID (không kèm caption)
  // category: "couple" | "night" | "trip" | "daily"
  photos: [
    { id: 1, src: "photos/photo-01.jpg", width: 683, height: 1024, orientation: "portrait", featured: true, category: "couple" },
    { id: 2, src: "photos/photo-15.jpg", width: 683, height: 1024, orientation: "portrait", category: "night" },
    { id: 3, src: "photos/photo-09.jpg", width: 1024, height: 683, orientation: "landscape", category: "daily" },
    { id: 4, src: "photos/photo-04.jpg", width: 683, height: 1024, orientation: "portrait", category: "trip" },
    { id: 5, src: "photos/photo-08.jpg", width: 768, height: 1024, orientation: "portrait", category: "daily" },
    { id: 6, src: "photos/photo-19.jpg", width: 1024, height: 768, orientation: "landscape", category: "couple" },
    { id: 7, src: "photos/photo-05.jpg", width: 683, height: 1024, orientation: "portrait", category: "night" },
    { id: 8, src: "photos/photo-11.jpg", width: 576, height: 1024, orientation: "portrait", category: "daily" },
    { id: 9, src: "photos/photo-12.jpg", width: 682, height: 1023, orientation: "portrait", category: "daily" },
    { id: 10, src: "photos/photo-18.jpg", width: 682, height: 1024, orientation: "portrait", category: "night" },
    { id: 11, src: "photos/photo-02.jpg", width: 683, height: 1024, orientation: "portrait", category: "trip" },
    { id: 12, src: "photos/photo-16.jpg", width: 1024, height: 683, orientation: "landscape", category: "daily" },
    { id: 13, src: "photos/photo-10.jpg", width: 700, height: 1024, orientation: "portrait", category: "daily" },
    { id: 14, src: "photos/photo-14.jpg", width: 683, height: 1024, orientation: "portrait", category: "daily" },
    { id: 15, src: "photos/photo-03.jpg", width: 683, height: 1024, orientation: "portrait", category: "trip" },
    { id: 16, src: "photos/photo-06.jpg", width: 683, height: 1024, orientation: "portrait", category: "night" },
    { id: 17, src: "photos/photo-17.jpg", width: 1024, height: 683, orientation: "landscape", category: "daily" },
    { id: 18, src: "photos/photo-07.jpg", width: 683, height: 1024, orientation: "portrait", category: "night" },
    { id: 19, src: "photos/photo-13.jpg", width: 1024, height: 574, orientation: "landscape", category: "daily" }
  ]
};
