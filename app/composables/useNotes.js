import { ref, onMounted } from "vue";

const notes = ref([]);

export const useNotes = () => {
  const { $toast } = useNuxtApp(); // ✅ Access global toast

  // ✅ Fetch all notes
  const fetchNotes = async () => {
    try {
      const res = await $fetch("/api/notes");
      notes.value = res.notes || res.data || [];
    } catch (err) {
      console.error("Error fetching notes:", err);
      $toast.error("Failed to load notes!");
    }
  };

  // ✅ Add new note
  const addNote = async (title, content) => {
    try {
      const res = await $fetch("/api/notes", {
        method: "POST",
        body: { title, content },
      });
      notes.value.push(res);
      $toast.success("Note added successfully 🎉");
    } catch (err) {
      console.error("Error adding note:", err);
      $toast.error("Error adding note 😢");
    }
  };

  // ✅ Delete note
  const deleteNote = async (id) => {
    try {
      await $fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });
      notes.value = notes.value.filter((note) => note._id !== id);
      $toast.success("Note deleted successfully 🗑️");
    } catch (err) {
      console.error("Error deleting note:", err);
      $toast.error("Error deleting note 😕");
    }
  };

  // ✅ Update note
  const updateNote = async (id, newTitle, newContent) => {
    try {
      const res = await $fetch(`/api/notes/${id}`, {
        method: "PUT",
        body: { title: newTitle, content: newContent },
      });
      const index = notes.value.findIndex((n) => n._id === id);
      if (index !== -1) notes.value[index] = res;
      $toast.success("Note updated successfully ✏️");
    } catch (err) {
      console.error("Error updating note:", err);
      $toast.error("Error updating note 😓");
    }
  };

  // ✅ Fetch single note
  const fetchSingleNote = async (id) => {
    try {
      const res = await $fetch(`/api/notes/${id}`);
      return res.note;
    } catch (err) {
      console.error("Error fetching single note:", err);
      $toast.error("Failed to load note details 😔");
    }
  };

  // ✅ Fetch all notes when composable mounts
  onMounted(fetchNotes);

  return {
    notes,
    addNote,
    deleteNote,
    updateNote,
    fetchNotes,
    fetchSingleNote,
  };
};
