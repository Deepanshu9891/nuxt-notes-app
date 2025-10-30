<script setup>
import { ref, onMounted } from "vue";

const theme = ref("light");

onMounted(() => {
  // Pehle se saved theme load karo
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    theme.value = savedTheme;
    document.documentElement.setAttribute("data-bs-theme", savedTheme);
  } else {
    // Default theme light rakho
    document.documentElement.setAttribute("data-bs-theme", "light");
  }
});

const toggleTheme = () => {
  theme.value = theme.value === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-bs-theme", theme.value);
  localStorage.setItem("theme", theme.value);
};
</script>

<template>
  <div>
    <!-- 🔹 Navbar -->
    <nav
      class="navbar navbar-expand-lg px-4"
      :class="theme === 'dark' ? 'navbar-dark bg-dark' : 'navbar-light bg-light'"
    >
      <NuxtLink to="/" class="navbar-brand fw-bold">
        📝 Nuxt Notes
      </NuxtLink>
      <div class="navbar-nav ms-auto">
        <NuxtLink to="/" class="nav-link">Home</NuxtLink>
        <NuxtLink to="/about" class="nav-link">About</NuxtLink>
        <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
      </div>
    </nav>

    <!-- 🔹 Page Content -->
    <div class="container mt-5">
      <NuxtPage />
    </div>

    <!-- 🔹 Footer -->
    <footer class="text-center text-muted py-3 mt-5 border-top">
      © 2025 The Web Creature Developed by Deepanshu
    </footer>

    <!-- 🔹 Dark Mode Toggle Button -->
    <button
      @click="toggleTheme"
      class="btn btn-outline-secondary position-fixed bottom-0 end-0 m-4 shadow"
      style="z-index: 9999"
    >
      {{ theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode" }}
    </button>
  </div>
</template>


<style>
* {
  user-select: none; /* text select disable */
  -webkit-user-select: none;
}
[contenteditable="true"], [contenteditable=""] {
  cursor: text;
}
[contenteditable="false"] {
  cursor: default !important;
  pointer-events: auto !important;
}
</style>
