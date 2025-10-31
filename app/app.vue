<script setup>
import { ref, onMounted } from "vue";

const theme = ref("light");

onMounted(() => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    theme.value = savedTheme;
    document.documentElement.setAttribute("data-bs-theme", savedTheme);
  } else {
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
    <!-- 🔹 Responsive Navbar -->
    <nav
      class="navbar navbar-expand-lg px-4"
      :class="theme === 'dark' ? 'navbar-dark bg-dark' : 'navbar-light bg-light'"
    >
      <div class="container-fluid">
        <!-- Brand -->
        <NuxtLink to="/" class="navbar-brand fw-bold">
          📝 Nuxt Notes
        </NuxtLink>

        <!-- Toggler Button for Mobile -->
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Navbar Links -->
        <div class="collapse navbar-collapse" id="navbarNav">
          <div class="navbar-nav ms-auto">
            <NuxtLink to="/" class="nav-link" active-class="active">Home</NuxtLink>
            <NuxtLink to="/about" class="nav-link" active-class="active">About</NuxtLink>
            <NuxtLink to="/contact" class="nav-link" active-class="active">Contact</NuxtLink>
          </div>
        </div>
      </div>
    </nav>

    <!-- 🔹 Page Content -->
    <div class="container mt-5">
      <NuxtPage />
    </div>

    <!-- 🔹 Footer -->
    <footer class="text-center text-muted py-3 mt-5 border-top">
      © 2025 The Web Creature • Developed by Deepanshu
    </footer>

    <!-- 🔹 Dark Mode Toggle -->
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
  user-select: none;
  -webkit-user-select: none;
}

[contenteditable="true"],
[contenteditable=""] {
  cursor: text;
}

[contenteditable="false"] {
  cursor: default !important;
  pointer-events: auto !important;
}

/* Mobile Navbar Adjustments */
.navbar-toggler {
  border: none;
  outline: none;
}

.navbar-toggler:focus {
  box-shadow: none;
}
</style>
