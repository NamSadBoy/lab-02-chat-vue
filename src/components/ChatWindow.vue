<script setup>
import { onMounted, ref } from 'vue'
import { useChatStore } from '../stores/chatStore'
import { storeToRefs } from 'pinia'
import MessageBubble from './MessageBubble.vue'
import MessageInput from './MessageInput.vue'
import { useBotReply } from '../composables/useBotReply'

const chatStore = useChatStore()
// Lấy dữ liệu danh sách tin nhắn đã lọc (filteredMessages) thay vì danh sách thô
const { rooms, currentRoomId, isBotTyping, currentFilter, filteredMessages, messageCount } = storeToRefs(chatStore)

const inputComponentRef = ref(null)
const { loadReplies, getRandomReply } = useBotReply()

const onUserSendMessage = async (content) => {
  chatStore.sendUserMessage(content)
  chatStore.isBotTyping = true
  
  setTimeout(() => {
    const botReply = getRandomReply()
    chatStore.sendBotMessage(botReply)
    chatStore.isBotTyping = false
  }, 1000)
}

onMounted(async () => {
  inputComponentRef.value?.focusInput()
  await loadReplies()
})
</script>

<template>
  <div class="chat-app-container">
    
    <div class="sidebar">
      <h3>Phòng Chat</h3>
      <div class="room-list">
        <button 
          v-for="room in rooms" 
          :key="room.id"
          class="btn-room"
          :class="{ 'active-room': currentRoomId === room.id }"
          @click="chatStore.changeRoom(room.id)"
        >
          📁 {{ room.name }}
        </button>
      </div>
    </div>

    <div class="chat-window">
      <div class="chat-header">
        <h2>{{ rooms.find(r => r.id === currentRoomId)?.name }}</h2>
        <div class="header-actions">
          <span>Hiển thị: {{ messageCount }}</span>
          <button class="btn-clear" @click="chatStore.clearMessages()">Xóa hết</button>
        </div>
      </div>

      <div class="filter-bar">
        <button :class="{ active: currentFilter === 'all' }" @click="currentFilter = 'all'">Tất cả</button>
        <button :class="{ active: currentFilter === 'user' }" @click="currentFilter = 'user'">Chỉ từ Bạn</button>
        <button :class="{ active: currentFilter === 'bot' }" @click="currentFilter = 'bot'">Chỉ từ Bot</button>
      </div>

      <div class="messages-display">
        <div v-if="filteredMessages.length === 0" class="empty-state">Không có tin nhắn nào thỏa mãn bộ lọc hoặc phòng trống.</div>
        
        <TransitionGroup name="list" tag="div" class="messages-list">
          <MessageBubble v-for="msg in filteredMessages" :key="msg.id" :message="msg" />
        </TransitionGroup>

        <div v-if="isBotTyping" class="bot-typing">
          <span class="dot"></span><span class="dot"></span><span class="dot"></span>
        </div>
      </div>

      <MessageInput ref="inputComponentRef" @send-message="onUserSendMessage" />
    </div>

  </div>
</template>

<style scoped>
/* Toàn bộ container bọc cả Sidebar và Chatbox */
.chat-app-container { display: flex; width: 700px; height: 600px; background: #fff; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.15); overflow: hidden; }

/* CSS dành cho Sidebar */
.sidebar { width: 250px; background: #2f3136; color: white; padding: 15px; display: flex; flex-direction: column; border-right: 1px solid #202225; }
.sidebar h3 { margin-top: 0; font-size: 16px; border-bottom: 1px solid #40444b; padding-bottom: 10px; }
.room-list { display: flex; flex-direction: column; gap: 8px; }
.btn-room { background: none; border: none; color: #b9bbbe; text-align: left; padding: 10px; border-radius: 4px; cursor: pointer; font-size: 14px; transition: background 0.2s; }
.btn-room:hover { background: #34373c; color: #fff; }
.active-room { background: #40444b !important; color: #fff !important; font-weight: bold; }

/* CSS Khung Chat chính bên phải */
.chat-window { flex: 1; display: flex; flex-direction: column; background: #fff; }
.chat-header { padding: 15px; background: #0084ff; color: white; display: flex; justify-content: space-between; align-items: center; }
.chat-header h2 { margin: 0; font-size: 16px; }
.header-actions { display: flex; align-items: center; gap: 10px; font-size: 13px; }
.btn-clear { background: rgba(255,255,255,0.2); border: none; color: white; padding: 5px 10px; border-radius: 4px; cursor: pointer; }
.btn-clear:hover { background: rgba(255,255,255,0.4); }

/* CSS Thanh bộ lọc */
.filter-bar { display: flex; background: #f0f2f5; padding: 5px 10px; gap: 5px; border-bottom: 1px solid #e4e6eb; }
.filter-bar button { background: white; border: 1px solid #ccd0d5; border-radius: 15px; padding: 4px 12px; font-size: 12px; cursor: pointer; color: #65676b; }
.filter-bar button.active { background: #0084ff; color: white; border-color: #0084ff; font-weight: bold; }

.messages-display { flex: 1; padding: 15px; overflow-y: auto; background: #f0f2f5; }
.empty-state { text-align: center; color: #8a8d91; margin-top: 50px; font-size: 14px; }
.bot-typing { display: flex; gap: 4px; padding: 10px; background: #e4e6eb; width: fit-content; border-radius: 12px; margin-bottom: 10px; }
.dot { width: 8px; height: 8px; background: #90949c; border-radius: 50%; animation: blink 1.4s infinite both; }
.dot:nth-child(2) { animation-delay: .2s; }
.dot:nth-child(3) { animation-delay: .4s; }

@keyframes blink { 0% { opacity: .2; } 20% { opacity: 1; } 100% { opacity: .2; } }
.list-enter-active, .list-leave-active { transition: all 0.3s ease; }
.list-enter-from { opacity: 0; transform: translateY(10px); }
.list-leave-to { opacity: 0; transform: translateX(10px); }
</style>