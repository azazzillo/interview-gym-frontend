import api from "./base";

export const feedApi = {
  getPosts: () => api.get("/post/"),

  createPost: (formData) =>
    api.upload("/post/create", formData),

  likePost: (id) =>
    api.post(`/post/${id}/like`),

  deletePost: (id) =>
    api.delete(`/post/${id}`),
  
  addComment: (id, content) => 
    api.post(`/post/${id}/comment`, { content }),

};