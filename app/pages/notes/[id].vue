<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNotes } from '~/composables/useNotes'

const route = useRoute()
const router = useRouter()
const { fetchSingleNote, deleteNote } = useNotes()

const id = route.params.id

const note = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  loading.value = true
  try {
    // fetchSingleNote should return the single note object (res.note)
    const n = await fetchSingleNote(id)
    if (!n) {
      error.value = 'Note not found.'
    } else {
      note.value = n
    }
  } catch (err) {
    console.error('Error loading note:', err)
    error.value = 'Failed to load note.'
  } finally {
    loading.value = false
  }
})

const handleDelete = async () => {
  const ok = confirm('Are you sure you want to delete this note? This cannot be undone.')
  if (!ok) return

  try {
    await deleteNote(id)
    // deleteNote in your composable already updates local array and shows a toast (if configured)
    router.push('/notes')
  } catch (err) {
    console.error('Delete failed:', err)
    // fallback: show browser alert if toast isn't set up
    alert('Failed to delete note.')
  }
}

const goEdit = () => {
  router.push(`/notes/edit/${id}`)
}
</script>

<template>
  <div class="container py-5">
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status" aria-hidden="true"></div>
      <div class="mt-2 text-muted">Loading note…</div>
    </div>

    <div v-else-if="error" class="text-center py-5">
      <p class="text-danger">{{ error }}</p>
      <NuxtLink to="/notes" class="btn btn-outline-primary mt-3">Back to notes</NuxtLink>
    </div>

    <div v-else class="row justify-content-center">
      <div class="col-lg-8">
        <div class="card shadow-sm border-0">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <h3 class="card-title mb-0">{{ note.title }}</h3>
              <div class="text-end">
                <span v-if="note.category" class="badge bg-secondary text-capitalize me-1">{{ note.category }}</span>
                <span v-if="note.pin" class="badge bg-warning text-dark">📌 Pinned</span>
              </div>
            </div>

            <p class="card-text text-muted mb-4" style="white-space:pre-wrap;">
              {{ note.content }}
            </p>

            <div class="d-flex justify-content-between align-items-center">
              <small class="text-muted">
                <span v-if="note.createdAt">Created: {{ new Date(note.createdAt).toLocaleString() }}</span>
              </small>

              <div>
                <button @click="goEdit" class="btn btn-sm btn-outline-secondary me-2">✏️ Edit</button>
                <button @click="handleDelete" class="btn btn-sm btn-outline-danger">🗑️ Delete</button>
                <NuxtLink to="/notes" class="btn btn-sm btn-link ms-2">Back</NuxtLink>
              </div>
            </div>
          </div>
        </div>

        <!-- optional raw data for debugging (remove in production) -->
        <!-- <pre class="mt-3">{{ note }}</pre> -->
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-title {
  word-break: break-word;
}
</style>
