import { ref } from "vue";

const users = ref([]);
const isLoading = ref(false);
const error = ref(null);

export function useUsersStore() {
  /* =========================
     FETCH USERS
  ========================= */
  const fetchUsers = async () => {
    try {
      isLoading.value = true;
      error.value = null;

      /* DELAY ARTIFICIAL */
      await new Promise((resolve) => {
        setTimeout(resolve, 3000);
      });

      const response = await fetch("/src/assets/users.json");

      if (!response.ok) {
        throw new Error("Error obteniendo usuarios");
      }

      const data = await response.json();

      users.value = data;
    } catch (err) {
      error.value = err.message;
    } finally {
      isLoading.value = false;
    }
  };

  /* =========================
     CREATE USER
  ========================= */
  const createUser = (user) => {
    users.value.push({
      ...user,
      id: Date.now(),
    });
  };

  /* =========================
     UPDATE USER
  ========================= */
  const updateUser = (updatedUser) => {
    const index = users.value.findIndex((user) => user.id === updatedUser.id);

    if (index !== -1) {
      users.value[index] = updatedUser;
    }
  };

  /* =========================
     DELETE USER
  ========================= */
  const deleteUser = (id) => {
    users.value = users.value.filter((user) => user.id !== id);
  };

  return {
    users,
    isLoading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}
