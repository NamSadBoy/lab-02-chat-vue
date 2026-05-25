<script setup>
import { computed, ref } from 'vue'
import { useChatStore } from '../stores/chatStore'

const props = defineProps({
  message: { type: Object, required: true }
})

const chatStore = useChatStore()

// Kiểm tra xem tin nhắn này có phải của User (Bạn) hay không
const isUser = computed(() => props.message.type === 'user')

// Trạng thái phục vụ sửa tin nhắn
const isEditing = ref(false)
const editInput = ref(props.message.content)

const formatTime = (date) => {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Thực hiện lưu sau khi sửa
const saveEdit = () => {
  if (!editInput.value.trim()) return
  chatStore.editMessage(props.message.id, editInput.value)
  isEditing.value = false
}

// Hủy bỏ trạng thái sửa
const cancelEdit = () => {
  editInput.value = props.message.content
  isEditing.value = false
}
</script>

<template>
  <div class="message-row" :class="{ 'user-row': isUser, 'bot-row': !isUser }">
    <div class="bubble" :class="isUser ? 'user-bubble' : 'bot-bubble'">
      <div class="bubble-header">
        <span class="sender-tag">{{ isUser ? 'Bạn' : 'Bot Hệ Thống' }}</span>
        
        <div v-if="isUser" class="actions-menu">
          <button @click="isEditing = !isEditing" class="btn-action-mini" title="Sửa">✏️</button>
          <button @click="chatStore.deleteMessage(props.message.id)" class="btn-action-mini" title="Xóa">🗑️</button>
        </div>
      </div>

      <div v-if="isEditing" class="edit-box">
        <input v-model="editInput" type="text" class="input-edit" @keyup.enter="saveEdit" />
        <div class="edit-buttons">
          <button @click="saveEdit" class="btn-save">Lưu</button>
          <button @click="cancelEdit" class="btn-cancel">Hủy</button>
        </div>
      </div>
      <p v-else class="message-content">{{ message.content }}</p>
      
      <span class="message-time">{{ formatTime(message.createdAt) }}</span>
    </div>
  </div>
</template>

<style scoped>
.message-row { display: flex; width: 100%; margin-bottom: 12px; }
.user-row { justify-content: flex-end; }
.bot-row { justify-content: flex-start; }
.bubble { max-width: 75%; padding: 10px 14px; border-radius: 12px; position: relative; box-shadow: 0 1px 2px rgba(0,0,0,0.1); }
.user-bubble { background-color: #0084ff; color: white; border-bottom-right-radius: 2px; }
.bot-bubble { background-color: #e4e6eb; color: black; border-bottom-left-radius: 2px; }

.bubble-header { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin-bottom: 4px; }
.sender-tag { font-size: 11px; font-weight: bold; opacity: 0.8; }

/* Menu ẩn/hiện khi hover */
.actions-menu { display: none; gap: 6px; }
.bubble:hover .actions-menu { display: flex; } 
.btn-action-mini { background: none; border: none; cursor: pointer; font-size: 12px; padding: 0 2px; }

.message-content { margin: 0; font-size: 14px; line-height: 1.4; word-break: break-word; }
.message-time { display: block; text-align: right; font-size: 10px; margin-top: 4px; opacity: 0.6; }

.edit-box { display: flex; flex-direction: column; gap: 5px; margin-top: 5px; }
.input-edit { width: 100%; padding: 6px; border-radius: 4px; border: 1px solid #ccd0d5; font-size: 13px; color: black; outline: none; }
.edit-buttons { display: flex; gap: 5px; justify-content: flex-end; }
.edit-buttons button { padding: 3px 8px; font-size: 11px; border: none; border-radius: 3px; cursor: pointer; font-weight: bold; }
.btn-save { background: #28a745; color: white; }
.btn-cancel { background: #6c757d; color: white; }
</style>