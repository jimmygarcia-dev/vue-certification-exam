<template>
  <div class="container">

    <div class="header">
      <h1>Usuarios</h1>

      <div class="header-actions">

        <button @click="toggleTheme">
          {{ theme === 'dark'
            ? '☀️ Light'
            : '🌙 Dark' }}
        </button>

        <button @click="openCreateModal">
          Crear Usuario
        </button>

      </div>
    </div>

    <div class="search-container">
      <input v-model="search" type="text" placeholder="Buscar usuarios..." />
    </div>

    <div v-if="isLoading">
      Cargando usuarios...
    </div>

    <div v-else-if="error">
      {{ error }}
    </div>

    <UsersTable v-else :users="filteredUsers" @edit="openEditModal" @delete="deleteUser" />

    <UserFormModal v-model="isModalOpen" :user="selectedUser" @save="handleSave" />

  </div>
</template>

<script setup>
import {
  computed,
  onMounted,
  ref,
} from "vue";

import UsersTable from "../components/UsersTable.vue";
import UserFormModal from "../components/UserFormModal.vue";

import { useUsersStore } from "../stores/useUsersStore";
import { useDebounce } from "../composables/useDebounce";
import { useTheme } from "../composables/useTheme";

const {
  users,
  isLoading,
  error,
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} = useUsersStore();

const {
  theme,
  toggleTheme,
} = useTheme();

const isModalOpen = ref(false);
const selectedUser = ref(null);

/* =========================
   SEARCH
========================= */
const search = ref("");

const debouncedSearch = useDebounce(
  search,
  600
);

const filteredUsers = computed(() => {
  if (!debouncedSearch.value) {
    return users.value;
  }

  return users.value.filter((user) => {
    return [
      user.name,
      user.email,
    ]
      .join(" ")
      .toLowerCase()
      .includes(
        debouncedSearch.value.toLowerCase()
      );
  });
});

onMounted(() => {
  fetchUsers();
});

const openCreateModal = () => {
  selectedUser.value = null;
  isModalOpen.value = true;
};

const openEditModal = (user) => {
  selectedUser.value = user;
  isModalOpen.value = true;
};

const handleSave = (user) => {
  if (user.id) {
    updateUser(user);
  } else {
    createUser(user);
  }
};
</script>

<style scoped>
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 24px;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.search-container {
  margin-bottom: 20px;
}

input {
  width: 100%;
  max-width: 350px;

  padding: 12px;

  border-radius: 10px;
  border: 1px solid var(--border-color);

  background: var(--card-color);
  color: var(--text-color);
}

button {
  padding: 10px 16px;

  border-radius: 10px;
  border: none;

  background: var(--card-color);
  color: var(--text-color);

  cursor: pointer;
}
</style>