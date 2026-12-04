
import api from "./api";

const customerService = {
    getCustomers: async () => {
        const response = await api.get("customers/");
        const data = response.data;

        if (Array.isArray(data)) {
            return data;
        }

        if (Array.isArray(data.results)) {
            return data.results;
        }

        return [];
    },
};

export default customerService;
