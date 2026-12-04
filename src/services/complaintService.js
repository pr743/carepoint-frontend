
import api from "./api";

const complaintService = {

    getMyComplaints: async () => {
        const response = await api.get("complaints/");
        const data = response.data;

        if (Array.isArray(data)) return data;
        if (Array.isArray(data.results)) return data.results;

        return [];
    },


    getAllComplaints: async () => {
        const response = await api.get("complaints/");
        const data = response.data;

        if (Array.isArray(data)) return data;
        if (Array.isArray(data.results)) return data.results;

        return [];
    },


    updateComplaintStatus: async (complaintId, status) => {
        const response = await api.patch(
            `complaints/${complaintId}/`,
            { status }
        );

        return response.data;
    },


    createComplaint: async (complaintData) => {
        const response = await api.post("complaints/", complaintData);
        return response.data;
    },


    getComplaintById: async (complaintId) => {
        const response = await api.get(`complaints/${complaintId}/`);
        return response.data;
    },


    getComplaintActivities: async (complaintId) => {
        const response = await api.get("complaint-activities/");
        const data = response.data;

        const activities = Array.isArray(data)
            ? data
            : Array.isArray(data.results)
                ? data.results
                : [];

        return activities.filter(
            (activity) => String(activity.complaint) === String(complaintId)
        );
    },


    assignComplaint: async (complaintId, staffId) => {
        const response = await api.patch(
            `complaints/${complaintId}/`,
            { assigned_to: staffId }
        );

        return response.data;
    },
};

export default complaintService;
