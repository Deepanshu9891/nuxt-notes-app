<template>
  <div class="home-page text-center py-5">
    <!-- Hero Section -->
    <div class="container mt-5">
      <h1 class="fw-bold display-4 mb-3">
        Welcome to <span class="text-success">Nuxt Notes</span> 📝
      </h1>
      <p class="lead text-muted mb-4">
        Create, edit, and organize your notes efficiently — all in one beautiful dashboard.
      </p>

      <NuxtLink to="/notes" class="btn btn-success btn-lg shadow px-4 py-2">
        🚀 Go to Notes
      </NuxtLink>
    </div>

    <!-- Features Section -->
    <div class="container mt-5">
      <div class="row g-4">
        <div class="col-md-4">
          <div class="card feature-card border-0 shadow-sm h-100">
            <div class="card-body">
              <h5 class="fw-bold">✍️ Create Notes</h5>
              <p class="text-muted mb-0">
                Write and save notes instantly with a clean interface.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card feature-card border-0 shadow-sm h-100">
            <div class="card-body">
              <h5 class="fw-bold">🔍 Search & Filter</h5>
              <p class="text-muted mb-0">
                Quickly find your notes using smart filters and categories.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card feature-card border-0 shadow-sm h-100">
            <div class="card-body">
              <h5 class="fw-bold">📌 Pin Important Notes</h5>
              <p class="text-muted mb-0">
                Keep your top notes highlighted for quick access anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="mt-5 text-muted">
      <small>© 2025 The Web Creature | Built with ❤️ using Nuxt 3 + Bootstrap</small>
    </footer>
  </div>
</template>

<style scoped>
.home-page {
  min-height: 90vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(to bottom right, #f8fff9, #e8f9ee);
}

.feature-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.feature-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

/* Dark mode support */
[data-bs-theme="dark"] .home-page {
  background: linear-gradient(to bottom right, #181818, #101010);
}
[data-bs-theme="dark"] .feature-card {
  background-color: #222;
  color: #eee;
}
[data-bs-theme="dark"] .text-muted {
  color: #bbb !important;
}
</style>
