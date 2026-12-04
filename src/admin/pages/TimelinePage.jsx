
import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

const ACTIVITY_TYPES = [
    "ALL",
    "CREATED",
    "ASSIGNED",
    "STATUS_CHANGED",
    "NOTE_ADDED",
];

const ACTIVITY_STYLES = {
    CREATED: {
        label: "Complaint Created",
        color: "bg-blue-100 text-blue-700",
        dot: "bg-blue-500",
    },
    ASSIGNED: {
        label: "Complaint Assigned",
        color: "bg-purple-100 text-purple-700",
        dot: "bg-purple-500",
    },
    STATUS_CHANGED: {
        label: "Status Changed",
        color: "bg-amber-100 text-amber-700",
        dot: "bg-amber-500",
    },
    NOTE_ADDED: {
        label: "Internal Note Added",
        color: "bg-emerald-100 text-emerald-700",
        dot: "bg-emerald-500",
    },
};

function formatDate(value) {
    if (!value) return "Date unavailable";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleString();
}

function getActivityLabel(type) {
    return ACTIVITY_STYLES[type]?.label || type?.replaceAll("_", " ") || "Activity";
}

export default function TimelinePage() {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");

    useEffect(() => {
        let active = true;

        const fetchActivities = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("complaint-activities/");
                const data = response.data;
                const records = Array.isArray(data)
                    ? data
                    : Array.isArray(data.results)
                        ? data.results
                        : [];

                if (active) {
                    setActivities(
                        [...records].sort(
                            (a, b) =>
                                new Date(b.created_at) - new Date(a.created_at)
                        )
                    );
                }
            } catch (err) {
                if (active) {
                    setError(
                        err.response?.data?.detail ||
                        "Unable to load activity records. Please try again."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchActivities();

        return () => {
            active = false;
        };
    }, []);

    const filteredActivities = useMemo(() => {
        return activities.filter((activity) => {
            const matchesType =
                filter === "ALL" || activity.activity_type === filter;

            const searchText = search.toLowerCase();

            const matchesSearch = [
                activity.description,
                activity.activity_type,
                activity.complaint_title,
                activity.actor_name,
                activity.actor_username,
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(searchText)
                );

            return matchesType && matchesSearch;
        });
    }, [activities, filter, search]);

    const counts = useMemo(() => {
        return {
            total: activities.length,
            created: activities.filter((a) => a.activity_type === "CREATED").length,
            assigned: activities.filter((a) => a.activity_type === "ASSIGNED").length,
            status: activities.filter((a) => a.activity_type === "STATUS_CHANGED").length,
            notes: activities.filter((a) => a.activity_type === "NOTE_ADDED").length,
        };
    }, [activities]);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">
                    Activity Timeline
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    Review important actions and updates across your support operations.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {[
                    { label: "Total Activities", value: counts.total },
                    { label: "Created", value: counts.created },
                    { label: "Assigned", value: counts.assigned },
                    { label: "Status Changes", value: counts.status },
                    { label: "Internal Notes", value: counts.notes },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <p className="text-sm text-slate-500">{item.label}</p>
                        <p className="mt-2 text-2xl font-bold text-slate-800">
                            {item.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h3 className="font-semibold text-slate-800">
                            Workspace activity
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Latest actions appear first.
                        </p>
                    </div>

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search activity..."
                        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:max-w-xs"
                    />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                    {ACTIVITY_TYPES.map((type) => (
                        <button
                            key={type}
                            onClick={() => setFilter(type)}
                            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${filter === type
                                    ? "bg-slate-800 text-white"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                        >
                            {type === "ALL" ? "All Activities" : getActivityLabel(type)}
                        </button>
                    ))}
                </div>

                <div className="mt-6">
                    {loading ? (
                        <div className="py-12 text-center text-sm text-slate-500">
                            Loading activity timeline...
                        </div>
                    ) : error ? (
                        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                            {error}
                            <button
                                onClick={() => window.location.reload()}
                                className="ml-2 font-semibold underline"
                            >
                                Reload
                            </button>
                        </div>
                    ) : filteredActivities.length === 0 ? (
                        <div className="py-12 text-center">
                            <p className="font-medium text-slate-700">
                                No activity records found
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                                Try changing your search or filter.
                            </p>
                        </div>
                    ) : (
                        <div className="relative space-y-0">
                            {filteredActivities.map((activity, index) => {
                                const style =
                                    ACTIVITY_STYLES[activity.activity_type] || {
                                        label: getActivityLabel(activity.activity_type),
                                        color: "bg-slate-100 text-slate-700",
                                        dot: "bg-slate-400",
                                    };

                                return (
                                    <div
                                        key={activity.id || `${activity.created_at}-${index}`}
                                        className="relative flex gap-4 pb-7"
                                    >
                                        <div className="relative flex flex-col items-center">
                                            <span
                                                className={`z-10 mt-1.5 h-3 w-3 rounded-full ${style.dot}`}
                                            />
                                            {index !== filteredActivities.length - 1 && (
                                                <span className="absolute top-5 h-full w-px bg-slate-200" />
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1 rounded-lg border border-slate-200 p-4">
                                            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                                <div>
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${style.color}`}
                                                    >
                                                        {style.label}
                                                    </span>

                                                    <p className="mt-2 text-sm font-medium text-slate-800">
                                                        {activity.description || "An activity was recorded."}
                                                    </p>
                                                </div>

                                                <span className="shrink-0 text-xs text-slate-500">
                                                    {formatDate(activity.created_at)}
                                                </span>
                                            </div>

                                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
                                                {activity.complaint_title && (
                                                    <span>
                                                        Complaint: {activity.complaint_title}
                                                    </span>
                                                )}

                                                {activity.complaint && (
                                                    <span>
                                                        Complaint ID: {String(activity.complaint)}
                                                    </span>
                                                )}

                                                {(activity.actor_name || activity.actor_username) && (
                                                    <span>
                                                        By: {activity.actor_name || activity.actor_username}
                                                    </span>
                                                )}

                                                {activity.old_value && (
                                                    <span>Previous: {activity.old_value}</span>
                                                )}

                                                {activity.new_value && (
                                                    <span>New: {activity.new_value}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
