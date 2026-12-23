/**
 * ============================================================
 *  CẤU HÌNH NỘI DUNG WEB SINH NHẬT BẢO ANH
 *  Bạn chỉ cần chỉnh sửa lời chúc, caption hoặc thêm ảnh ở file này!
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
  // Để trống "" sẽ tự phát hộp nhạc Noel (We Wish You a Merry Christmas, Silent Night, Jingle Bells).
  customAudioUrl: "",

  // LỜI CHÚC SINH NHẬT — Bạn có thể sửa nội dung bên dưới bất cứ lúc nào!
  letter: {
    salutation: "Gửi Bảo Anh thương yêu của anh,",
    paragraphs: [
      "Chúc mừng sinh nhật em — cô gái nhỏ sinh vào đêm Giáng Sinh 24/12 thật đặc biệt! Cảm ơn em vì đã xuất hiện và làm những ngày bình thường của anh trở nên ấm áp và rực rỡ hơn bao giờ hết.",
      "Tuổi mới rồi, anh chúc Bảo Anh lúc nào cũng giữ được nụ cười thật tươi, luôn khỏe mạnh, bình yên, gặp thật nhiều điều may mắn và đạt được mọi ước mơ mà em ấp ủ.",
      "Mỗi tấm ảnh ở đây đều là một kỷ niệm anh rất trân quý. Mong rằng những mùa Giáng Sinh và những năm tháng sắp tới, anh vẫn luôn được ở bên cạnh, cùng em đi ăn thật nhiều món ngon và chụp thêm thật nhiều khung hình đẹp hơn nữa.",
      "(Anh để sẵn khoảng trống này để viết thêm thật nhiều lời yêu thương gửi riêng cho em nha ♥)"
    ],
    closing: "Thương em nhiều lắm,",
    signature: "Từ anh iu của Bảo Anh ♥",
    dateStamp: "24 tháng 12 • Giáng Sinh An Lành & Sinh Nhật Vui Vẻ"
  },

  // DANH SÁCH 19 ẢNH POLAROID
  // category: "couple" | "night" | "trip" | "daily"
  photos: [
    {
      id: 1,
      src: "photos/photo-01.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      featured: true,
      category: "couple",
      caption: "Đôi mình bên nhau ♥",
      note: "Khoảnh khắc photobooth siêu cưng — bên em lúc nào cũng vui hết!",
      date: "Kỷ niệm #01"
    },
    {
      id: 2,
      src: "photos/photo-15.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      category: "night",
      caption: "Độc nhất vô nhị ✨",
      note: "Và giải thưởng thuộc về cô gái xinh nhất đêm nay bên cây cầu ánh tím.",
      date: "Kỷ niệm #02"
    },
    {
      id: 3,
      src: "photos/photo-09.jpg",
      width: 1024,
      height: 683,
      orientation: "landscape",
      category: "daily",
      caption: "Ngôi sao sáng nhất ★",
      note: "Đội mũ beret chọc má dễ thương xỉu luôn nè.",
      date: "Kỷ niệm #03"
    },
    {
      id: 4,
      src: "photos/photo-04.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      category: "trip",
      caption: "Tóc bím siêu cưng",
      note: "Nụ cười tỏa nắng giữa nông trại cừu xanh mướt.",
      date: "Kỷ niệm #04"
    },
    {
      id: 5,
      src: "photos/photo-08.jpg",
      width: 768,
      height: 1024,
      orientation: "portrait",
      category: "daily",
      caption: "Đi ăn sushi cùng em",
      note: "Đồ ăn ngon nhưng nhìn em còn thích hơn nhiều.",
      date: "Kỷ niệm #05"
    },
    {
      id: 6,
      src: "photos/photo-19.jpg",
      width: 1024,
      height: 768,
      orientation: "landscape",
      category: "couple",
      caption: "Đi quân sự vẫn mang anh theo ♥",
      note: "Chiếc điện thoại với hình nền đôi mình đáng yêu hết phần thiên hạ.",
      date: "Kỷ niệm #06"
    },
    {
      id: 7,
      src: "photos/photo-05.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      category: "night",
      caption: "Đêm lấp lánh ánh đèn",
      note: "Ánh đèn vàng phía sau cũng không rực rỡ bằng em.",
      date: "Kỷ niệm #07"
    },
    {
      id: 8,
      src: "photos/photo-11.jpg",
      width: 576,
      height: 1024,
      orientation: "portrait",
      category: "daily",
      caption: "Nắng chiều thanh xuân",
      note: "Dịu dàng như một thước phim mùa hè đầy nắng.",
      date: "Kỷ niệm #08"
    },
    {
      id: 9,
      src: "photos/photo-12.jpg",
      width: 682,
      height: 1023,
      orientation: "portrait",
      category: "daily",
      caption: "Áo dài trắng & bong bóng bay",
      note: "Khoảnh khắc trong trẻo và đáng nhớ vô cùng.",
      date: "Kỷ niệm #09"
    },
    {
      id: 10,
      src: "photos/photo-18.jpg",
      width: 682,
      height: 1024,
      orientation: "portrait",
      category: "night",
      caption: "Rực rỡ giữa đêm đông",
      note: "Ánh đèn đỏ rực ấm áp đúng chất đêm Giáng Sinh.",
      date: "Kỷ niệm #10"
    },
    {
      id: 11,
      src: "photos/photo-02.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      category: "trip",
      caption: "Làm quen bạn cừu mới",
      note: "Hai em nhỏ siêu dễ thương giữa thảm cỏ xanh.",
      date: "Kỷ niệm #11"
    },
    {
      id: 12,
      src: "photos/photo-16.jpg",
      width: 1024,
      height: 683,
      orientation: "landscape",
      category: "daily",
      caption: "Góc nghiêng gây thương nhớ",
      note: "Ánh đèn quán ấm áp và nụ cười nhẹ thật xinh.",
      date: "Kỷ niệm #12"
    },
    {
      id: 13,
      src: "photos/photo-10.jpg",
      width: 700,
      height: 1024,
      orientation: "portrait",
      category: "daily",
      caption: "Nét film dịu dàng",
      note: "Góc sofa caro như bước ra từ một cuốn phim vintage.",
      date: "Kỷ niệm #13"
    },
    {
      id: 14,
      src: "photos/photo-14.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      category: "daily",
      caption: "Cô gái UIT rạng rỡ",
      note: "Tự hào về em — luôn năng lượng và tỏa sáng nhé!",
      date: "Kỷ niệm #14"
    },
    {
      id: 15,
      src: "photos/photo-03.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      category: "trip",
      caption: "Góc bình yên giữa trời xanh",
      note: "Hoodie đen, tóc tết hai bên — đơn giản mà cuốn hút lạ thường.",
      date: "Kỷ niệm #15"
    },
    {
      id: 16,
      src: "photos/photo-06.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      category: "night",
      caption: "Khoảnh khắc thật dịu dàng",
      note: "Một nụ cười khẽ làm tan chảy cả gió đêm.",
      date: "Kỷ niệm #16"
    },
    {
      id: 17,
      src: "photos/photo-17.jpg",
      width: 1024,
      height: 683,
      orientation: "landscape",
      category: "daily",
      caption: "Dễ thương quá trời luôn",
      note: "Biểu cảm phồng má giơ tay chữ V không thể đáng yêu hơn.",
      date: "Kỷ niệm #17"
    },
    {
      id: 18,
      src: "photos/photo-07.jpg",
      width: 683,
      height: 1024,
      orientation: "portrait",
      category: "night",
      caption: "Ngầu nhưng vẫn dễ thương",
      note: "Đội nón ngược cool ngầu dưới ánh đèn tháp đêm.",
      date: "Kỷ niệm #18"
    },
    {
      id: 19,
      src: "photos/photo-13.jpg",
      width: 1024,
      height: 574,
      orientation: "landscape",
      category: "daily",
      caption: "Chiều nhẹ nhàng ở quán quen",
      note: "Mong em luôn có những buổi chiều thư thái và an yên như thế này.",
      date: "Kỷ niệm #19"
    }
  ]
};
