import api from "./api";

const accountService = {

    getAccounts: async () => {
        const response = await api.get("accounts/");
        const data = response.data;

        if (Array.isArray(data)) return data;
        if (Array.isArray(data.results)) return data.results;

        return [];
    },


    getSupportStaff: async () => {
        const accounts = await accountService.getAccounts();

        return accounts.filter(
            (account) => account.role === "SUPPORT"
        );
    },
};

export default accountService;