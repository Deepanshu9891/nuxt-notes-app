<script setup>
import { useRoute, useRouter } from "vue-router";
import { ref, onMounted } from "vue";
import { useNotes } from "~/composables/useNotes";

const { fetchSingleNote, updateNote } = useNotes();
const route = useRoute();
const router = useRouter();
const id = route.params.id; // 🟢 Note ID from route param

const title = ref("");
const content = ref("");

// 🟢 Fetch single note when page mounts
onMounted(async () => {
  const note = await fetchSingleNote(id); // directly get the note
  if (note) {
    title.value = note.title;
    content.value = note.content;
  }
});

// 🟢 Save changes
const saveChanges = async () => {
  await updateNote(id, title.value, content.value); // backend update call
  router.push("/notes"); // redirect after update
};
</script>

<template>
  <div class="container mt-5">
    <h2>Edit Note</h2>

    <div v-if="!title && !content" class="text-muted">Loading note...</div>

    <div v-else>
      <div class="mb-3">
        <label class="form-label">Title</label>
        <input v-model="title" class="form-control" />
      </div>

      <div class="mb-3">
        <label class="form-label">Content</label>
        <textarea v-model="content" class="form-control" rows="4"></textarea>
      </div>

      <button class="btn btn-primary" @click="saveChanges">Save Changes</button>
    </div>
  </div>
</template>
