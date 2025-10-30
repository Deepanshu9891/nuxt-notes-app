<script setup>
import { ref, onMounted } from "vue";

const theme = ref("light");

onMounted(() => {
  if (process.client) {
    // Yeh ensure karega ki yeh code sirf browser me chale
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      theme.value = savedTheme;
      document.documentElement.setAttribute("data-bs-theme", savedTheme);
    }
  }
});

const toggleTheme = () => {
  if (process.client) {
    theme.value = theme.value === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-bs-theme", theme.value);
    localStorage.setItem("theme", theme.value);
  }
};
</script>

<template>
  <button @click="toggleTheme" class="btn btn-outline-secondary">
    {{ theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode" }}
  </button>
</template>
