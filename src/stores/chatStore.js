import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useChatStore = defineStore('chat', () => {
  // --- STATE ---
  // Mức Giỏi: Quản lý danh sách các phòng chat
  const rooms = ref([
    { id: 'fit4104', name: 'Lớp học FIT4104' },
    { id: 'general', name: 'Thảo luận chung' },
    { id: 'random', name: 'Phòng Chat Bot ngẫu nhiên' }
  ])
  
  // Phòng chat hiện tại đang chọn
  const currentRoomId = ref('fit4104')

  // Cấu trúc dữ liệu tin nhắn phân tách theo roomId
  // Mức Cơ bản+: Khôi phục dữ liệu ban đầu từ localStorage nếu có
  const savedMessages = localStorage.getItem('chat_v2_messages')
  const messagesByRoom = ref(savedMessages ? JSON.parse(savedMessages) : {
    fit4104: [],
    general: [],
    random: []
  })

  const isBotTyping = ref(false)
  
  // Khá: Bộ lọc hiển thị ('all', 'user', 'bot')
  const currentFilter = ref('all')

  // --- WATCHER (Mức Cơ bản+: Tự động lưu vào localStorage khi có thay đổi) ---
  watch(messagesByRoom, (newVal) => {
    localStorage.setItem('chat_v2_messages', JSON.stringify(newVal))
  }, { deep: true })

  // --- GETTERS ---
  // Lấy danh sách tin nhắn gốc của phòng hiện tại
  const currentRoomMessages = computed(() => {
    return messagesByRoom.value[currentRoomId.value] || []
  })

  // Mức Khá: Tính toán danh sách tin nhắn sau khi áp dụng bộ lọc (Hiển thị ra UI)
  const filteredMessages = computed(() => {
    if (currentFilter.value === 'user') {
      return currentRoomMessages.value.filter(m => m.type === 'user')
    }
    if (currentFilter.value === 'bot') {
      return currentRoomMessages.value.filter(m => m.type === 'bot')
    }
    return currentRoomMessages.value
  })

  const messageCount = computed(() => filteredMessages.value.length)

  // --- ACTIONS ---
  // Chuyển đổi phòng chat
  const changeRoom = (roomId) => {
    currentRoomId.value = roomId
    currentFilter.value = 'all' // Reset bộ lọc về mặc định khi đổi phòng
  }

  // Thêm tin nhắn của User vào đúng phòng hiện tại
  const sendUserMessage = (content) => {
    if (!messagesByRoom.value[currentRoomId.value]) {
      messagesByRoom.value[currentRoomId.value] = []
    }
    messagesByRoom.value[currentRoomId.value].push({
      id: Date.now(),
      sender: 'Bạn',
      content: content,
      createdAt: new Date(),
      type: 'user'
    })
  }

  // Thêm tin nhắn của Bot vào đúng phòng hiện tại
  const sendBotMessage = (content) => {
    if (!messagesByRoom.value[currentRoomId.value]) {
      messagesByRoom.value[currentRoomId.value] = []
    }
    messagesByRoom.value[currentRoomId.value].push({
      id: Date.now() + 1,
      sender: 'Bot Hệ Thống',
      content: content,
      createdAt: new Date(),
      type: 'bot'
    })
  }

  // Mức Trung bình: Xóa một tin nhắn cụ thể theo ID
  const deleteMessage = (messageId) => {
    messagesByRoom.value[currentRoomId.value] = currentRoomMessages.value.filter(
      m => m.id !== messageId
    )
  }

  // Mức Trung bình: Sửa nội dung một tin nhắn cụ thể theo ID
  const editMessage = (messageId, newContent) => {
    const msg = currentRoomMessages.value.find(m => m.id === messageId)
    if (msg) {
      msg.content = newContent
      msg.createdAt = new Date() // Cập nhật lại thời gian sửa nếu muốn
    }
  }

  // Xóa toàn bộ hội thoại của phòng hiện tại
  const clearMessages = () => {
    messagesByRoom.value[currentRoomId.value] = []
  }

  return {
    rooms,
    currentRoomId,
    isBotTyping,
    currentFilter,
    filteredMessages,
    messageCount,
    changeRoom,
    sendUserMessage,
    sendBotMessage,
    deleteMessage,
    editMessage,
    clearMessages
  }
})
// Mức Trung bình: Chỉ cho xóa tin nhắn nếu là của user
  const deleteMessage = (messageId) => {
    const currentRoomMessages = messagesByRoom.value[currentRoomId.value] || []
    const targetMsg = currentRoomMessages.find(m => m.id === messageId)
    
    // Ràng buộc bảo mật: Đúng tin nhắn của user mới cho xóa
    if (targetMsg && targetMsg.type === 'user') {
      messagesByRoom.value[currentRoomId.value] = currentRoomMessages.filter(
        m => m.id !== messageId
      )
    }
  }

  // Mức Trung bình: Chỉ cho sửa tin nhắn nếu là của user
  const editMessage = (messageId, newContent) => {
    const currentRoomMessages = messagesByRoom.value[currentRoomId.value] || []
    const msg = currentRoomMessages.find(m => m.id === messageId)
    
    // Ràng buộc bảo mật: Đúng tin nhắn của user mới cho sửa
    if (msg && msg.type === 'user') {
      msg.content = newContent
      msg.createdAt = new Date()
    }
  }