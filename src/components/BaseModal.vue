<template>
  <Teleport to="body">
    <div v-if="modelValue" class="modal-overlay" @click.self="closeModal">
      <div class="modal-container">

        <div class="modal-header">
          <slot name="header" />

          <button class="close-button" @click="closeModal">
            ✕
          </button>
        </div>

        <div class="modal-body">
          <slot />
        </div>

        <div class="modal-footer">
          <slot name="footer" />
        </div>

      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
});

const emit = defineEmits([
  "update:modelValue",
]);

const closeModal = () => {
  emit("update:modelValue", false);
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;

  background: rgba(0, 0, 0, 0.5);

  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 999;
}

.modal-container {
  width: 100%;
  max-width: 500px;

  background: white;
  border-radius: 16px;

  overflow: hidden;

  animation: fadeIn 0.2s ease;
}

.modal-header,
.modal-footer {
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  border-bottom: none;
}

.close-button {
  border: none;
  background: none;
  cursor: pointer;
  font-size: 18px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>