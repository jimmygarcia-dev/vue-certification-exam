<template>
  <div class="table-container">
    <!-- SEARCH -->
    <div v-if="searchable" class="table-actions">
      <input v-model="search" type="text" placeholder="Buscar..." class="table-search" />
    </div>

    <!-- TABLE -->
    <div class="table-wrapper">
      <table class="base-table">
        <thead>
          <tr>
            <th v-for="column in columns" :key="column.key" @click="handleSort(column)"
              :class="{ sortable: column.sortable }">
              <div class="th-content">
                {{ column.label }}

                <span v-if="column.sortable">
                  <span v-if="sortKey === column.key && sortOrder === 'asc'">
                    ↑
                  </span>

                  <span v-else-if="
                    sortKey === column.key &&
                    sortOrder === 'desc'
                  ">
                    ↓
                  </span>
                </span>
              </div>
            </th>

            <th v-if="$slots.actions">
              Acciones
            </th>
          </tr>
        </thead>

        <tbody>
          <!-- LOADING -->
          <tr v-if="loading">
            <td :colspan="columns.length + 1" class="table-state">
              Cargando...
            </td>
          </tr>

          <!-- EMPTY -->
          <tr v-else-if="filteredData.length === 0">
            <td :colspan="columns.length + 1" class="table-state">
              Sin resultados
            </td>
          </tr>

          <!-- ROWS -->
          <tr v-else v-for="row in filteredData" :key="row.id">
            <td v-for="column in columns" :key="column.key">
              <!-- SLOT -->
              <slot :name="column.key" :row="row" :value="row[column.key]">
                {{ row[column.key] }}
              </slot>
            </td>

            <!-- ACTIONS -->
            <td v-if="$slots.actions">
              <slot name="actions" :row="row" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import {
  computed,
  ref,
} from "vue";

const props = defineProps({
  columns: {
    type: Array,
    required: true,
  },

  data: {
    type: Array,
    default: () => [],
  },

  loading: {
    type: Boolean,
    default: false,
  },

  searchable: {
    type: Boolean,
    default: true,
  },
});

const search = ref("");

const sortKey = ref("");
const sortOrder = ref("asc");

/* =========================
   SORT
========================= */
const handleSort = (column) => {
  if (!column.sortable) return;

  if (sortKey.value === column.key) {
    sortOrder.value =
      sortOrder.value === "asc"
        ? "desc"
        : "asc";
  } else {
    sortKey.value = column.key;
    sortOrder.value = "asc";
  }
};

/* =========================
   FILTER + SORT
========================= */
const filteredData = computed(() => {
  let items = [...props.data];

  /* SEARCH */
  if (search.value) {
    items = items.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(search.value.toLowerCase())
    );
  }

  /* SORT */
  if (sortKey.value) {
    items.sort((a, b) => {
      const aValue = a[sortKey.value];
      const bValue = b[sortKey.value];

      if (sortOrder.value === "asc") {
        return aValue > bValue ? 1 : -1;
      }

      return aValue < bValue ? 1 : -1;
    });
  }

  return items;
});
</script>

<style scoped>
.table-container {
  width: 100%;
}

.table-actions {
  margin-bottom: 16px;
}

.table-search {
  width: 100%;
  max-width: 300px;

  padding: 10px 14px;

  border: 1px solid #d1d5db;
  border-radius: 10px;

  outline: none;
}

.table-wrapper {
  overflow-x: auto;
}

.base-table {
  width: 100%;
  border-collapse: collapse;
}

.base-table th,
.base-table td {
  padding: 14px;
  text-align: left;
  border-bottom: 1px solid #e5e7eb;
}

.base-table th {
  background: #f9fafb;
  font-weight: 600;
}

.th-content {
  display: flex;
  align-items: center;
  gap: 6px;
}

.sortable {
  cursor: pointer;
  user-select: none;
}

.sortable:hover {
  background: #f3f4f6;
}

.table-state {
  text-align: center;
  padding: 24px;
}
</style>