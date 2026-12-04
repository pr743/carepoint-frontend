import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export const getCsrfToken = async () => {
    const response = await api.get("auth/csrf/");
    return response.data.csrfToken;
};

api.interceptors.request.use(async (config) => {
    const method = (config.method || "get").toLowerCase();

    if (["post", "put", "patch", "delete"].includes(method)) {
        const csrfToken = await getCsrfToken();
        config.headers["X-CSRFToken"] = csrfToken;
    }

    return config;
});

export default api;
