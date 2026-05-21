<template>
  <BaseModal v-model="isOpen">

    <template #header>
      <h2>
        {{ isEditing ? 'Editar Usuario' : 'Crear Usuario' }}
      </h2>
    </template>

    <form @submit.prevent="handleSubmit">

      <div class="field">
        <label>Nombre</label>

        <input v-model="form.name" type="text" required />
      </div>

      <div class="field">
        <label>Email</label>

        <input v-model="form.email" type="email" required />
      </div>

      <div class="field checkbox">
        <input v-model="form.status" type="checkbox" />

        <label>Activo</label>
      </div>

      <button type="submit">
        Guardar
      </button>

    </form>

  </BaseModal>
</template>

<script setup>
import {
  computed,
  reactive,
  watch,
} from "vue";

import BaseModal from "./BaseModal.vue";

const props = defineProps({
  modelValue: Boolean,
  user: Object,
});

const emit = defineEmits([
  "update:modelValue",
  "save",
]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => {
    emit("update:modelValue", value);
  },
});

const form = reactive({
  id: null,
  name: "",
  email: "",
  status: true,
});

const isEditing = computed(() => !!form.id);

watch(
  () => props.user,
  (user) => {
    if (user) {
      Object.assign(form, user);
    } else {
      form.id = null;
      form.name = "";
      form.email = "";
      form.status = true;
    }
  },
  {
    immediate: true,
  }
);

const handleSubmit = () => {
  emit("save", {
    ...form,
  });

  isOpen.value = false;
};
</script>
<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* =========================
   FIELDS
========================= */
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field label {
  color: var(--text-color);
  font-weight: 500;
}

.checkbox {
  flex-direction: row;
  align-items: center;
}

/* =========================
   INPUTS
========================= */
input {
  width: 100%;

  padding: 12px;

  border-radius: 10px;
  border: 1px solid var(--border-color);

  background: var(--card-color);
  color: var(--text-color);

  outline: none;

  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;
}

input:focus {
  border-color: #3b82f6;
}

/* =========================
   CHECKBOX
========================= */
.checkbox input {
  width: auto;
}

/* =========================
   BUTTON
========================= */
button {
  padding: 12px 16px;

  border: none;
  border-radius: 10px;

  background: var(--primary-color);
  color: white;

  font-weight: 600;

  cursor: pointer;

  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

button:hover {
  opacity: 0.9;
}

button:active {
  transform: scale(0.98);
}
</style>