# AI_PROMPTS.md — Lab 02 Chat UI Vue 3

## Prompt 1

| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Khởi tạo cấu trúc thư mục dự án Vue 3 + Vite phối hợp Pinia Store và tạo các thành phần giao diện chia nhỏ. |
| Prompt đã dùng | `làm cho tôi theo đúng yêu cầu trong này [kèm file đính kèm LAB_02_SV_Chat_UI_Vue3.md]` |
| AI trả lời tóm tắt | Hướng dẫn lệnh khởi tạo qua Vite, cung cấp cấu trúc sơ đồ cây cho thư mục `src/`, mã nguồn file cấu hình `main.js` và khung sườn cho Pinia store quản lý tin nhắn đơn giản. |
| Code đã lấy từ AI | Cấu trúc file cấu hình `main.js`, hàm setup và cấu trúc State/Actions mẫu trong `chatStore.js`. |
| Tôi đã sửa gì | Chỉnh sửa tên một số Action của store, thiết lập lại cách tính thời gian khởi tạo tin nhắn bằng đối tượng `new Date()`. |
| Tôi hiểu gì sau khi sửa | Hiểu được vai trò của cấu trúc dự án chuẩn, việc chia tách Store giúp dữ liệu được tập trung một nơi, không bị phân tán hoặc phải truyền liên tục qua nhiều tầng props phức tạp (Prop Drilling). |

## Prompt 2

| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Hoàn thiện toàn bộ mã nguồn của các component con, component điều phối chính, tệp dữ liệu JSON và tầng logic tự động phản hồi. |
| Prompt đã dùng | `tiếp đi làm full mã code cho bài này đi` |
| AI trả lời tóm tắt | Cung cấp mã nguồn chi tiết cho `MessageBubble.vue` (hiển thị), `MessageInput.vue` (nhập liệu, kiểm tra độ dài văn bản), `ChatWindow.vue` (giao diện chính tích hợp TransitionGroup), file tĩnh `public/mock-replies.json` và Composable `useBotReply.js` xử lý đọc file bằng Axios. |
| Code đã lấy từ AI | Toàn bộ logic giao tiếp Props/Emit giữa `ChatWindow` và `MessageInput`, watcher kiểm tra độ dài chuỗi ký tự, hiệu ứng css transition, cùng cơ chế gọi Axios đọc file JSON trong thư mục public. |
| Tôi đã sửa gì | Chỉnh sửa lại các class CSS để giao diện trông cân đối hơn, căn lề bong bóng chat rõ ràng theo màu sắc sinh động hơn. |
| Tôi hiểu gì sau khi sửa | Hiểu sâu về cách ràng buộc dữ liệu hai chiều bằng `v-model`, cách component con truyền dữ liệu ngược lên cha bằng `emit`, và cách dùng `defineExpose` để cha chủ động gọi hàm focus vào ô input của con khi mounted. |

## Prompt 3

| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Bổ sung và tích hợp toàn bộ các tính năng nâng cao mở rộng từ mức Cơ bản+ đến Giỏi theo yêu cầu thử thách của đề bài. |
| Prompt đã dùng | `làm thêm phần mở rộng cho tôi gồm: Mức Thử thách Cơ bản+ Lưu lịch sử chat vào localStorage và tự khôi phục khi reload trang. Trung bình Thêm chức năng sửa hoặc xóa một tin nhắn đã gửi. Khá Thêm bộ lọc chỉ xem tin nhắn của user, bot hoặc tất cả. Giỏi Tạo chế độ nhiều phòng chat, mỗi phòng có danh sách tin nhắn riêng trong Pinia store.` |
| AI trả lời tóm tắt | Nâng cấp toàn diện `chatStore.js` để tổ chức dữ liệu mảng tin nhắn theo dạng Object cặp Key-Value (`roomId: [messages]`), bổ sung `watch` liên tục đồng bộ dữ liệu vào `localStorage`, tích hợp thêm computed `filteredMessages` để lọc tin nhắn, đồng thời bổ sung layout sidebar chọn phòng chat tại `ChatWindow.vue`. |
| Code đã lấy từ AI | Logic hàm `watch` đồng bộ sâu (`deep: true`) với localStorage, cấu trúc hàm xử lý mảng `filter` để lọc tin nhắn theo trạng thái, logic CRUD sửa đổi và xóa phần tử mảng bằng ID. |
| Tôi đã sửa gì | Chỉnh sửa lại cấu trúc giao diện CSS để tích hợp thêm thanh Sidebar bên trái rộng 250px, phối hợp hiển thị hài hòa với Khung chat bên phải để tạo thành một ứng dụng Chat hoàn chỉnh dạng Desktop. |
| Tôi hiểu gì sau khi sửa | Hiểu rõ sức mạnh của Pinia Store khi xử lý các cấu trúc dữ liệu phức tạp (như Object chứa nhiều mảng con). Hiểu được cách dùng `watch` để tự động hóa việc lưu trữ dữ liệu xuống bộ nhớ trình duyệt mà không cần phải gọi thủ công sau mỗi lần gửi tin nhắn. |

## Prompt 4

| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Thắt chặt quyền hạn chỉnh sửa dữ liệu, chỉ cho phép người dùng can thiệp vào tin nhắn của chính mình. |
| Prompt đã dùng | `sửa và xóa tin nhắn của mình thôi` |
| AI trả lời tóm tắt | Cập nhật điều kiện `v-if="isUser"` tại file `MessageBubble.vue` nhằm ẩn menu công cụ Sửa/Xóa đối với các tin nhắn có nguồn gốc từ Bot. Đồng thời bổ sung các câu lệnh câu điều kiện `if (msg.type === 'user')` bên trong các action của store để chặn can thiệp dữ liệu trái phép ở tầng logic. |
| Code đã lấy từ AI | Khối lệnh kiểm tra điều kiện bảo vệ dữ liệu trong `MessageBubble.vue` và hai hàm `deleteMessage`, `editMessage` cập nhật tại `chatStore.js`. |
| Tôi đã sửa gì | Tự mình viết thêm thông báo hoặc tùy chỉnh lại CSS để các nút ✏️ và 🗑️ chỉ xuất hiện mượt mà khi người dùng di chuột (hover) vào đúng phần bong bóng chat của mình. |
| Tôi hiểu gì sau khi sửa | Hiểu được tầm quan trọng của việc kiểm tra và bảo vệ tính toàn vẹn của dữ liệu ở cả hai tầng: tầng giao diện (UI - ẩn nút bấm để người dùng không kích hoạt được) và tầng logic hệ thống (Store - kiểm tra điều kiện nghiêm ngặt để phòng trường hợp lỗi hoặc can thiệp từ bên ngoài). |