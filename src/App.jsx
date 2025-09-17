import { useEffect, useState } from "react";
import { getPosts } from "./api/posts";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

export default function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const data = await getPosts();
    setPosts(data);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">📌 Посты</h1>
      <PostForm onAdd={(post) => setPosts([...posts, post])} />
      <PostList
        posts={posts}
        onDelete={(id) => setPosts(posts.filter((p) => p.id !== id))}
      />
    </div>
  );
}
