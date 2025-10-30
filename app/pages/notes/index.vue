<script setup>
import { ref, computed } from "vue";
import { useNotes } from "~/composables/useNotes";

const { notes, deleteNote } = useNotes();
const searchQuery = ref("");

// ✅ Filtered notes based on search input
const filteredNotes = computed(() =>
  notes.value.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
);
</script>

<template>
  <div class="container py-5">
    <!-- Header -->
    <div class="d-flex flex-column flex-sm-row justify-content-between align-items-center mb-4">
      <h2 class="fw-bold mb-3 mb-sm-0">📝 My Notes</h2>

      <NuxtLink to="/notes/create" class="btn btn-primary">
        + Add New Note
      </NuxtLink>
    </div>

    <!-- Search Bar -->
    <div class="mb-4">
      <input
        v-model="searchQuery"
        type="text"
        class="form-control"
        placeholder="Search notes..."
      />
    </div>

    <!-- Notes Grid -->
    <div v-if="filteredNotes.length" class="row g-4">
      <div v-for="note in filteredNotes" :key="note._id" class="col-md-6">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-body">
            <h5 class="card-title fw-semibold text-primary">{{ note.title }}</h5>
           <p class="card-text text-muted">{{ note.content.slice(0, 100) }}...</p>


            <div class="d-flex justify-content-end mt-3">

                   <NuxtLink
                :to="`/notes/${note._id}`"
                class="btn btn-outline-primary btn-sm"
              >
                👁️ Read
              </NuxtLink>

              <NuxtLink
                :to="`/notes/edit/${note._id}`"
                class="btn btn-outline-secondary btn-sm me-2"
              >
                ✏️ Edit
              </NuxtLink>
              <button
                @click="deleteNote(note._id)"
                class="btn btn-outline-danger btn-sm"
              >
                🗑 Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center text-muted mt-5">
      <p>No notes found. Try adding one!</p>
    </div>
  </div>
</template>
