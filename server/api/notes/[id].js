import connectDB from "../../db/connect";
import Note from "../../models/Note";

export default defineEventHandler(async (event) => {
  await connectDB();

  const id = event.context.params.id;
  const method = event.node.req.method;

  try {
    // 🟢 GET single note
    if (method === "GET") {
      const note = await Note.findById(id);
      if (!note) throw new Error("Note not found");
      return { success: true, note };
    }

    // 🟡 PUT (update single note)
    if (method === "PUT") {
      const body = await readBody(event);
      const updated = await Note.findByIdAndUpdate(id, body, { new: true });
      return { success: true, note: updated };
    }

    // 🔴 DELETE (delete single note)
    if (method === "DELETE") {
      await Note.findByIdAndDelete(id);
      return { success: true, message: "Note deleted successfully" };
    }
  } catch (err) {
    return { success: false, message: err.message };
  }
});
