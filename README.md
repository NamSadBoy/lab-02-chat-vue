# Lab 02 — Chat UI Vue 3

## Thông tin sinh viên

| Hạng mục | Chi tiết |
|---|---|
| Họ tên | Nguyễn Trọng Nam |
| Mã sinh viên | 1771020495 |
| Lớp | CNTT17-10 |
| Link repository | https://github.com/NamSadBoy/lab-02-chat-vue |
| Cách chạy project | `npm install` và `npm run dev` |

## Kết quả thực hiện

| Hạng mục | Chi tiết |
|---|---|
| Chức năng | **Chức năng cơ bản**: Gửi tin nhắn, hiển thị bong bóng chat phân biệt User/Bot, auto-focus, hiển thị trạng thái "Bot đang nhập...", thông báo và chặn gửi khi vượt quá 200 ký tự, hiệu ứng trượt `<TransitionGroup>` mượt mà khi tin nhắn xuất hiện.<br>**Chức năng mở rộng (Nâng cao)**:<br>- *Cơ bản+*: Tích hợp tự động lưu lịch sử chat vào `localStorage` và tự khôi phục dữ liệu gốc ngay khi reload trang.<br>- *Trung bình*: Thêm bộ công cụ mini cho phép sửa nội dung và xóa tin nhắn (Ràng buộc: chỉ áp dụng với tin nhắn của chính mình).<br>- *Khá*: Thêm thanh bộ lọc trạng thái (Xem tất cả / Chỉ xem tin nhắn từ Bạn / Chỉ xem tin nhắn từ Bot).<br>- *Giỏi*: Tạo kiến trúc đa phòng chat (Sidebar chọn phòng), mỗi phòng quản lý một danh sách tin nhắn độc lập trong Pinia store. |
| AI hỗ trợ | AI hỗ trợ dựng cấu trúc khung ban đầu (scaffold) cho toàn bộ dự án; Gợi ý thiết kế Pinia Store sử dụng Composition API; Tạo hàm Composable `useBotReply.js` để đọc file API cục bộ bằng Axios; Cung cấp khung cho bộ lọc và cơ chế CRUD tin nhắn theo phòng. |
| Sinh viên tự làm | Thiết kế toàn bộ giao diện CSS chi tiết (giao diện chia đôi màn hình Sidebar/Chatbox tiện lợi); Phân quyền bảo mật tại giao diện để ẩn nút Sửa/Xóa đối với tin nhắn của Bot; Viết hàm kiểm tra ràng buộc ở Store để chặn sửa đổi dữ liệu Bot; Thực hiện đổi tên các biến và cấu trúc lại các hàm đồng bộ dữ liệu. |
| Kiểm tra hiểu code | **Nếu bỏ dòng `<TransitionGroup>` đi thì sao?**<br>Nếu bỏ thẻ `<TransitionGroup>` và thay bằng thẻ `<div>` thông thường, ứng dụng vẫn chạy đúng logic, tin nhắn vẫn được thêm/sửa/xóa bình thường trong bộ nhớ. Tuy nhiên, trải nghiệm người dùng sẽ bị giảm sút do các tin nhắn mới xuất hiện hoặc biến mất một cách đột ngột, "giật cục" chứ không có hiệu ứng trượt lướt và mờ dần (Animation) mượt mà của CSS. |
| Ảnh minh chứng | ![alt text](image.png) |