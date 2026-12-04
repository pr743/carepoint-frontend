
import api from "./api";

const authService = {

    getCsrfToken: async () => {
        const response = await api.get("auth/csrf/");
        return response.data;
    },


    login: async (username, password) => {
        await authService.getCsrfToken();

        const response = await api.post("auth/login/", {
            username,
            password,
        });

        return response.data;
    },


    register: async (customerData) => {
        await authService.getCsrfToken();

        const response = await api.post(
            "auth/register/",
            customerData
        );

        return response.data;
    },


    logout: async () => {
        const response = await api.post("auth/logout/");
        return response.data;
    },


    getCurrentUser: async () => {
        const response = await api.get("auth/me/");
        return response.data;
    },
};

export default authService;
