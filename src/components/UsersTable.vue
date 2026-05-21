<template>
  <table>
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Email</th>
        <th>Status</th>
        <th>Acciones</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="user in users" :key="user.id">
        <td>{{ user.name }}</td>
        <td>{{ user.email }}</td>

        <td>
          {{ user.status ? 'Activo' : 'Inactivo' }}
        </td>

        <td>
          <button @click="$emit('edit', user)">
            Editar
          </button>

          <button @click="$emit('delete', user.id)">
            Eliminar
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  users: Array,
});

defineEmits([
  "edit",
  "delete",
]);
</script>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border-bottom: 1px solid #e5e7eb;
  padding: 14px;
  text-align: left;
}

button {
  margin-right: 8px;
  padding: 8px 12px;
  cursor: pointer;
}
</style>