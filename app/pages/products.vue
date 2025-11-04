<template>
  <div class="container mx-auto p-6">
    <!-- Category Filter -->
    <div class="flex space-x-4 mb-6">
      <button
        v-for="category in filteredProducts"
        :key="category"
        @click="selectedCategory = category"
        class="px-4 py-2 rounded border hover:bg-gray-200"
        :class="{ 'bg-primary text-white': selectedCategory === category }"
      >
        {{ category.category }}
      </button>
    </div>

    <!-- product Listings -->
    <div v-if="pending" class="text-center text-gray-500">Loading...</div>
    <div v-else-if="products.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink
        v-for="product in filteredProducts"
        :key="product.id"
        class="p-4 bg-white shadow-custom rounded-lg hover:shadow-lg transition"
      >
        <h2 class="text-xl font-semibold text-amber-950">{{ product.title }}</h2>
        <p class="text-gray-500">{{ product.price }}</p>
         <p class="text-gray-700 mt-2">{{ product.rating }}</p>
          <p class="text-gray-700 mt-2">{{ product.availabilityStatus }}</p>
        <span class="px-2 py-1 bg-primary text-white rounded">{{ product.category }}</span>
        </NuxtLink>
    </div>

    <div v-else class="text-center text-red-500">No products found</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

const products = ref([]);
const pending = ref(true);
const error = ref(null);
const selectedCategory = ref("All categories");

async function fetchproducts() {
  try {
    pending.value = true;
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) throw new Error("Failed to fetch products");

    products.value = await response.json().then(data => data.products)
    console.log(products.value)
  } catch (err) {
    console.error("Error fetching products:", err);
    error.value = err;
  } finally {
    pending.value = false;
  }
}

// Computed property for filtering products by category
const filteredProducts = computed(() =>
  selectedCategory.value === "All categories"
    ? products.value
    : products.value.filter((product) => product.category === selectedCategory.value)
);


// Fetch products when component mounts
onMounted(fetchproducts);
</script>
