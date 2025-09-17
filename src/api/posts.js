import axios from "axios";

const API = axios.create({
  baseURL: "https://simpletest.compnet.kz", // твой backend Ingress
});

export const getPosts = async () => {
  const res = await API.get("/posts");
  return res.data;
};

export const createPost = async (post) => {
  const res = await API.post("/posts", post);
  return res.data;
};

export const updatePost = async (id, post) => {
  const res = await API.put(`/posts/${id}`, post);
  return res.data;
};

export const deletePost = async (id) => {
  const res = await API.delete(`/posts/${id}`);
  return res.data;
};
