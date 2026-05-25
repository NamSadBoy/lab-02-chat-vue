import { ref } from 'vue'
import axios from 'axios'

export function useBotReply() {
  const replies = ref([])
  const error = ref(null)

  const loadReplies = async () => {
    try {
      const response = await axios.get('/mock-replies.json')
      replies.value = response.data
    } catch (err) {
      error.value = 'Lỗi tải dữ liệu'
      replies.value = ["Hệ thống bận, thử lại sau nhé!"]
    }
  }

  const getRandomReply = () => {
    if (replies.value.length === 0) return "Đang xử lý..."
    const randomIndex = Math.floor(Math.random() * replies.value.length)
    return replies.value[randomIndex]
  }

  return { replies, error, loadReplies, getRandomReply }
}