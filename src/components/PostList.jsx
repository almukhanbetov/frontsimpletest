import { deletePost } from "../api/posts";

export default function PostList({ posts, onDelete }) {
  return (
    <div className="grid gap-4">
      {posts.map((p) => (
        <div key={p.id} className="card">
          <h2 className="text-lg font-bold">{p.title}</h2>
          <p className="text-gray-700">{p.content}</p>
          <button
            onClick={() => {
              deletePost(p.id).then(() => onDelete(p.id));
            }}
            className="btn mt-2 bg-red-600 hover:bg-red-700"
          >
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}
