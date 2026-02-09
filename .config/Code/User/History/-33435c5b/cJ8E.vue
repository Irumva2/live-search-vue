<template>
  <div class="search-container">
    <input
      v-model="query"
      type="text"
      placeholder="Search products..."
      class="search-input"
    />

    <ul
      v-if="filteredProducts.length"
      ref="dropdown"
      class="dropdown"
    >
      <li
        v-for="product in filteredProducts"
        :key="product.id"
        class="dropdown-item"
      >
        {{ product.name }}
      </li>
    </ul>

    <p v-else class="no-results">No products found</p>
  </div>
</template>

<script setup>
import { ref, computed, onUpdated } from 'vue'

/* Search input */
const query = ref('')

/* Dropdown reference */
const dropdown = ref(null)

/* Product list */
const products = ref([
  { id: 1, name: 'Laptop' },
  { id: 2, name: 'Phone' },
  { id: 3, name: 'Headphones' },
  { id: 4, name: 'Keyboard' },
  { id: 5, name: 'Mouse' }
])

/* Live filtered products */
const filteredProducts = computed(() =>
  products.value.filter(product =>
    product.name.toLowerCase().includes(query.value.toLowerCase())
  )
)

/* Runs AFTER DOM updates */
onUpdated(() => {
  console.log('Filtered results:', filteredProducts.value)

  if (dropdown.value) {
    console.log(
      'Dropdown height:',
      dropdown.value.offsetHeight + 'px'
    )
  }
})
</script>

<style scoped>
.search-container {
  width: 300px;
  margin: 40px auto;
  font-family: Arial, sans-serif;
}

.search-input {
  width: 100%;
  padding: 8px;
  font-size: 14px;
}

.dropdown {
  list-style: none;
  padding: 0;
  margin: 4px 0;
  border: 1px solid #ccc;
}

.dropdown-item {
  padding: 8px;
  cursor: pointer;
}

.dropdown-item:hover {
  background-color: #f0f0f0;
}

.no-results {
  color: gray;
  font-size: 14px;
}
</style>
