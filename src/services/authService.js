import api, { getCsrfToken } from "./api";

const authService = {
    getCsrfToken: async () => {
        return await getCsrfToken();
    },

    login: async (username, password) => {
        await getCsrfToken();

        const response = await api.post("auth/login/", {
            username,
            password,
        });

        return response.data;
    },

    register: async (customerData) => {
        await getCsrfToken();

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
        return (await api.get("auth/me/")).data;
    },
};

export default authService;
