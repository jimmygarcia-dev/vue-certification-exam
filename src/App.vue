<template>
  <UsersView />
</template>

<script setup>
import { ref, watch } from "vue";
import { useDebounce } from "./composables/useDebounce";
import BaseTable from "./components/BaseTable.vue"
import UsersView from "./views/UsersView.vue"

const search = ref("");

const debouncedSearch = useDebounce(search, 1000);

/* API CALL */
watch(debouncedSearch, (value) => {
  if (!value) return;

  console.log("Buscar en API:", value);
});

const loading = false;

const columns = [
  {
    key: "name",
    label: "Nombre",
    sortable: true,
  },
  {
    key: "email",
    label: "Email",
    sortable: true,
  },
  {
    key: "status",
    label: "Estado",
  },
];

const users = [
  {
    id: 1,
    name: "Jimmy",
    email: "jimmy@test.com",
    status: true,
  },
  {
    id: 2,
    name: "Ana",
    email: "ana@test.com",
    status: false,
  },
];

const editUser = (user) => {
  console.log(user);
};
</script>

<style>
.active {
  color: green;
}

.inactive {
  color: red;
}
</style>