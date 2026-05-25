<script setup>
// Định nghĩa props để đóng/mở và hiển thị nội dung modal
defineProps({
  isOpen: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: 'Xác nhận'
  }
})

// Định nghĩa sự kiện đóng và xác nhận hành động
const emit = defineEmits(['close', 'confirm'])
</script>

<template>
  <Transition name="modal-fade">
    <div v-if="isOpen" class="modal-overlay" @click.self="emit('close')">
      <div class="modal-container">
        <div class="modal-header">
          <h3>{{ title }}</h3>
          <button class="btn-close-x" @click="emit('close')">&times;</button>
        </div>
        
        <div class="modal-body">
          <slot></slot>
        </div>
        
        <div class="modal-footer">
          <button class="btn-secondary" @click="emit('close')">Hủy bỏ</button>
          <button class="btn-danger" @click="emit('confirm')">Xác nhận</button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal-container {
  background: white;
  width: 400px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.modal-header {
  padding: 15px;
  background: #f7f9fa;
  border-bottom: 1px solid #e4e6eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  font-size: 16px;
  color: #1c1e21;
}

.btn-close-x {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #65676b;
}

.modal-body {
  padding: 20px;
  font-size: 14px;
  color: #050505;
  line-height: 1.5;
}

.modal-footer {
  padding: 12px 15px;
  background: #f7f9fa;
  border-top: 1px solid #e4e6eb;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

button {
  padding: 8px 16px;
  border-radius: 4px;
  border: none;
  font-weight: bold;
  cursor: pointer;
  font-size: 13px;
}

.btn-secondary {
  background: #e4e6eb;
  color: #4b4f56;
}

.btn-secondary:hover {
  background: #d8dadf;
}

.btn-danger {
  background: #fa3e3e;
  color: white;
}

.btn-danger:hover {
  background: #e33535;
}

/* CSS hiệu ứng Transition Fade */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>