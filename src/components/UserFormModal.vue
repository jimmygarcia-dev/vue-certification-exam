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

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.checkbox {
  flex-direction: row;
  align-items: center;
}

input {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
}

button {
  padding: 12px;
  border: none;
  border-radius: 10px;

  background: #111827;
  color: white;

  cursor: pointer;
}
</style>