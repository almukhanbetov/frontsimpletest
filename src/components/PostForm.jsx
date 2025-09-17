import { useState } from "react";
import { createPost } from "../api/posts";

export default function PostForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    const newPost = await createPost({ title, content });
    onAdd(newPost);
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-2">
      <input
        type="text"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border rounded p-2"
      />
      <textarea
        placeholder="Содержимое"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border rounded p-2"
      />
      <button type="submit" className="btn w-full">
        Добавить пост
      </button>
    </form>
  );
}
