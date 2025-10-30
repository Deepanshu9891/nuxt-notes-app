import connectDB from "../../db/connect";
import Note from "../../models/Note";

export default defineEventHandler(async (event) => {
  await connectDB();

  const method = event.node.req.method;

  try {
    // 🟢 GET → saare notes fetch karne ke liye
    if (method === "GET") {
      const notes = await Note.find().sort({ createdAt: -1 });
      return { success: true, notes };
    }

    // 🟡 POST → naya note create karne ke liye
    if (method === "POST") {
      const body = await readBody(event);
      const newNote = await Note.create({
        title: body.title,
        content: body.content,
      });
      return { success: true, note: newNote };
    }

    // 🔴 Agar koi aur method aaye toh error
    return { success: false, message: "Invalid request method" };
  } catch (err) {
    console.error("API Error:", err);
    return { success: false, message: err.message };
  }
});
