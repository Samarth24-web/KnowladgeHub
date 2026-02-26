import API from "./api";

export const authService = {
  signup: (data) => API.post("/auth/signup", data),

  login: async (data) => {
    const response = await API.post("/auth/login", data);

    // backend returns token as string
    const token = response.data;

    localStorage.setItem("token", token);

    return token;
  },

  logout: () => {
    localStorage.removeItem("token");
  },

  isLoggedIn: () => !!localStorage.getItem("token"),
};