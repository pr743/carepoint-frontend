
import api from "./api";

const ownerService = {

    getAdmins: async () => {
        const response = await api.get("owner/admins/");
        return response.data;
    },


    createAdmin: async (adminData) => {
        const response = await api.post(
            "owner/admins/create/",
            adminData
        );
        return response.data;
    },
};

export default ownerService;
