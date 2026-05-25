<script setup>
import { ref, watch } from 'vue'

const emit = defineEmits(['send-message'])
const textInput = ref('')
const inputRef = ref(null)
const charWarning = ref(false)

watch(textInput, (newVal) => {
  charWarning.value = newVal.length > 200
})

const handleSend = () => {
  if (!textInput.value.trim() || textInput.value.length > 200) return
  emit('send-message', textInput.value)
  textInput.value = ''
  inputRef.value?.focus()
}

defineExpose({
  focusInput: () => inputRef.value?.focus()
})
</script>

<template>
  <div class="input-container">
    <div class="input-box">
      <input 
        ref="inputRef"
        v-model="textInput" 
        type="text" 
        placeholder="Nhập nội dung tin nhắn..." 
        @keyup.enter="handleSend"
      />
      <button @click="handleSend" :disabled="textInput.length > 200 || !textInput.trim()">Gửi</button>
    </div>
    <div class="info-row">
      <span v-if="charWarning" class="warning-text">Vượt quá 200 ký tự!</span>
      <span class="char-count" :class="{ 'danger': charWarning }">{{ textInput.length }}/200</span>
    </div>
  </div>
</template>

<style scoped>
.input-container { padding: 15px; border-top: 1px solid #e4e6eb; background: #fff; }
.input-box { display: flex; gap: 10px; }
input { flex: 1; padding: 10px; border: 1px solid #ccd0d5; border-radius: 20px; outline: none; font-size: 14px; }
button { padding: 0 20px; background: #0084ff; color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: bold; }
button:disabled { background: #cccccc; cursor: not-allowed; }
.info-row { display: flex; justify-content: space-between; font-size: 12px; margin-top: 5px; color: #65676b; }
.warning-text { color: #fa3e3e; }
.danger { color: #fa3e3e; font-weight: bold; }
</style>