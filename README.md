# Chúc Mừng Sinh Nhật Bảo Anh ✦ 24/12/2007

Trang web quà tặng sinh nhật đêm Giáng Sinh — **Từ anh iu tới Bảo Anh** ♥

## Tính năng
- **Mở hộp quà 3D**: Chạm vào hộp quà để bật nhạc Noel và tung ảnh Polaroid lấp lánh.
- **Bầu trời sao đêm & tuyết rơi Noel**: Hiệu ứng sao lấp lánh, sao băng, tuyết rơi nhẹ và pháo hoa sao trời (có nút tạm dừng).
- **Nhạc Noel hộp nhạc**: Tích hợp sẵn hộp nhạc 3 bản nhạc Giáng Sinh kinh điển (*We Wish You a Merry Christmas*, *Silent Night*, *Jingle Bells*), hoặc dễ dàng đổi sang file `.mp3` riêng.
- **Album 19 ảnh Polaroid**: Khung ảnh Polaroid dán băng dính washi, lọc theo chủ đề, chạm để phóng to dạng Lightbox và thả tim kỷ niệm.
- **Bánh kem thổi nến & Ước điều ước**: Tương tác thổi nến cùng pháo hoa sao trời.
- **Phong thư lời chúc**: Niêm phong sáp đỏ mở ra lá thư riêng từ anh iu.

## Cách sửa lời chúc / đổi nhạc / thêm ảnh sau này
Mở file `content.js`:
1. **Sửa lời chúc**: chỉnh mảng `letter.paragraphs` và `letter.signature`.
2. **Đổi sang nhạc `.mp3` riêng**: đặt file nhạc vào thư mục `audio/noel.mp3` rồi điền `customAudioUrl: "audio/noel.mp3"`.
3. **Sửa caption / thêm ảnh**: chỉnh danh sách `photos` trong `content.js`.

Sau khi sửa xong, chỉ cần commit & push lên GitHub (Vercel sẽ tự động deploy bản mới nếu đã kết nối, hoặc chạy `npx vercel --prod`).
