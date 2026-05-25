export function useTimeFormat() {
  // Định dạng giờ:phút (ví dụ: 14:30)
  const formatShortTime = (date) => {
    if (!date) return ''
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  // Định dạng đầy đủ ngày giờ nếu cần mở rộng sau này
  const formatFullDateTime = (date) => {
    if (!date) return ''
    return new Date(date).toLocaleString([], {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  return {
    formatShortTime,
    formatFullDateTime
  }
}