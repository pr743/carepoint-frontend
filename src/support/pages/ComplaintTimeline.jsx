
import { useEffect, useState } from "react";
import {
    Clock,
    FilePlus,
    UserCheck,
    RefreshCw,
    MessageSquare,
    Loader2,
    History,
    AlertCircle,
} from "lucide-react";

import api from "../../services/api";

const activityConfig = {
    CREATED: {
        label: "Complaint Created",
        icon: FilePlus,
        color: "text-blue-600",
        background: "bg-blue-100",
    },
    ASSIGNED: {
        label: "Complaint Assigned",
        icon: UserCheck,
        color: "text-purple-600",
        background: "bg-purple-100",
    },
    STATUS_CHANGED: {
        label: "Status Changed",
        icon: RefreshCw,
        color: "text-amber-600",
        background: "bg-amber-100",
    },
    NOTE_ADDED: {
        label: "Investigation Note Added",
        icon: MessageSquare,
        color: "text-green-600",
        background: "bg-green-100",
    },
};

const ComplaintTimeline = ({ complaintId, refreshKey = 0 }) => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("complaint-activities/");

                const data = Array.isArray(response.data)
                    ? response.data
                    : response.data.results || [];

                const filteredActivities = data
                    .filter(
                        (item) =>
                            String(item.complaint) === String(complaintId)
                    )
                    .sort(
                        (a, b) =>
                            new Date(b.created_at) -
                            new Date(a.created_at)
                    );

                setActivities(filteredActivities);
            } catch {
                setError("Unable to load complaint activity history.");
            } finally {
                setLoading(false);
            }
        };

        if (complaintId) {
            fetchActivities();
        }
    }, [complaintId, refreshKey]);

    return (
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-5 flex items-center gap-2">
                <History className="h-5 w-5 text-blue-600" />

                <h3 className="text-lg font-semibold text-slate-800">
                    Complaint Activity Timeline
                </h3>
            </div>

            {loading ? (
                <div className="flex items-center gap-2 py-4 text-sm text-slate-500">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading activity history...
                </div>
            ) : error ? (
                <div className="flex items-center gap-2 text-sm text-red-600">
                    <AlertCircle className="h-4 w-4" />
                    {error}
                </div>
            ) : activities.length === 0 ? (
                <p className="text-sm text-slate-500">
                    No activity history available yet.
                </p>
            ) : (
                <div className="relative space-y-5">
                    {activities.map((activity) => {
                        const config =
                            activityConfig[activity.activity_type] || {
                                label: activity.activity_type,
                                icon: Clock,
                                color: "text-slate-600",
                                background: "bg-slate-100",
                            };

                        const ActivityIcon = config.icon;

                        return (
                            <div
                                key={activity.id}
                                className="relative flex gap-4"
                            >
                                <div
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${config.background}`}
                                >
                                    <ActivityIcon
                                        className={`h-5 w-5 ${config.color}`}
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h4 className="text-sm font-semibold text-slate-800">
                                        {config.label}
                                    </h4>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {new Date(
                                            activity.created_at
                                        ).toLocaleString()}
                                    </p>

                                    <p className="mt-2 text-sm text-slate-700">
                                        {activity.description}
                                    </p>

                                    <p className="mt-2 text-xs text-slate-500">
                                        Performed by: {activity.actor || "System"}
                                    </p>

                                    {activity.old_value && (
                                        <p className="mt-1 text-xs text-slate-500">
                                            Previous: {activity.old_value}
                                        </p>
                                    )}

                                    {activity.new_value && (
                                        <p className="mt-1 text-xs text-slate-500">
                                            New: {activity.new_value}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
};

export default ComplaintTimeline;
