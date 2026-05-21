<template>
  <div class="container">

    <div class="header">
      <h1>Usuarios</h1>

      <button @click="openCreateModal">
        Crear Usuario
      </button>
    </div>

    <!-- SEARCH -->
    <div class="search-container">
      <input v-model="search" type="text" placeholder="Buscar usuarios..." />
    </div>

    <!-- LOADING -->
    <div v-if="isLoading">
      Cargando usuarios...
    </div>

    <!-- ERROR -->
    <div v-else-if="error">
      {{ error }}
    </div>

    <!-- TABLE -->
    <UsersTable v-else :users="filteredUsers" @edit="openEditModal" @delete="deleteUser" />

    <!-- MODAL -->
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

const {
  users,
  isLoading,
  error,
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} = useUsersStore();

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

.search-container {
  margin-bottom: 20px;
}

input {
  width: 100%;
  max-width: 350px;

  padding: 12px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
}

button {
  padding: 10px 16px;
  border-radius: 10px;
  border: none;

  background: #111827;
  color: white;

  cursor: pointer;
}
</style>