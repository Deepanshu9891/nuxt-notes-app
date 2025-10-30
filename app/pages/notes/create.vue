<script setup>
import { ref } from 'vue'
import { useNotes } from '~/composables/useNotes'
const { addNote } = useNotes()
const router = useRouter()

const title = ref('')
const content = ref('')

const saveNote = () => {
  if (title.value && content.value) {
    addNote(title.value, content.value)
    router.push('/notes')
  }
}
</script>

<template>
  <div class="container mt-5">
    <h2>Add Note</h2>
    <div class="mb-3">
      <label class="form-label">Title</label>
      <input v-model="title" class="form-control" placeholder="Enter note title" />
    </div>
    <div class="mb-3">
      <label class="form-label">Content</label>
      <textarea v-model="content" class="form-control" rows="4" placeholder="Enter note content"></textarea>
    </div>
    <button class="btn btn-success" @click="saveNote">Save</button>
  </div>
</template>
