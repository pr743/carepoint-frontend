import { useCallback, useEffect, useState } from "react";

import api from "../../services/api";
import complaintService from "../../services/complaintService";
import customerService from "../../services/customerService";
import { ACTIVITIES_ENDPOINT } from "../constants/complaint";

const DEFAULT_ERROR =
    "Unable to load dashboard data. Check your connection and login.";


const toList = (data) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
};

export default function useAdminData() {
    const [complaints, setComplaints] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const load = useCallback(async (isActive = () => true) => {
        try {
            setLoading(true);
            setError("");

            const [complaintData, customerData, activityResponse] =
                await Promise.all([
                    complaintService.getAllComplaints(),
                    customerService.getCustomers(),
                    api.get(ACTIVITIES_ENDPOINT),
                ]);

            if (!isActive()) return;
            setComplaints(toList(complaintData));
            setCustomers(toList(customerData));
            setActivities(toList(activityResponse.data));
        } catch (err) {
            console.error("Admin dashboard data loading failed:", err);
            if (isActive()) setError(err.response?.data?.detail || DEFAULT_ERROR);
        } finally {
            if (isActive()) setLoading(false);
        }
    }, []);

    useEffect(() => {
        let active = true;
        load(() => active);
        return () => {
            active = false;
        };
    }, [load]);

    return {
        complaints,
        customers,
        activities,
        loading,
        error,
        refetch: () => load(),
    };
}