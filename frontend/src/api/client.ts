import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export const apiClient = axios.create({
  baseURL,
  headers: { Accept: "application/json" },
});

// Attach the bearer token (JWT) issued by POST /auth/login to every request.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("devmind_token");
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Centralized 401 handling -> drop the session and bounce to /login.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("devmind_token");
      localStorage.removeItem("devmind_user");
      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
