<script setup>
import { useColorMode } from "#imports";
import { onMounted } from "vue";

const colorMode = useColorMode();

onMounted(() => {
  if (!colorMode.preference) {
    colorMode.preference = "system"; // Ensure a default theme on hydration
  }
});

const toggleDarkMode = () => {
  colorMode.preference = colorMode.preference === "dark" ? "light" : "dark";
};
</script>

<template>
  <div
    :class="{ dark: colorMode.preference === 'dark' }"
    class="min-h-screen transition-all"
  >
    <!-- Header -->
    <header
      class="p-4 bg-gray-200 dark:bg-gray-800 text-black dark:text-white flex justify-between"
    >
    
      <ClientOnly>
        <button
          @click="toggleDarkMode"
          class="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded-lg"
        >
          Toggle Dark Mode ({{ colorMode.preference || "system" }})
        </button>
      </ClientOnly>
    </header>

    <!-- Page Content -->
    <main class="p-4">
      <slot />
    </main>
  </div>
</template>

<style>
.dark {
  background-color: #1a202c;
  color: white;
}
</style>
