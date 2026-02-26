import API from "./api";

export const articleService = {
  getAll: () => API.get("/articles"),

  search: (keyword) =>
    API.get(`/articles/search?keyword=${keyword}`),

  create: (data) => API.post("/articles", data),

  delete: (id) => API.delete(`/articles/${id}`),

  improve: (content) =>
    fetch("http://localhost:8080/api/articles/ai/improve", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: content,
    }).then((res) => res.text()),
};