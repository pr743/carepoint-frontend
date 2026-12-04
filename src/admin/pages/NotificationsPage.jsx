
import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

function formatDate(value) {
    if (!value) return "Date unavailable";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleString();
}

function getTypeLabel(type) {
    return (type || "GENERAL").replaceAll("_", " ");
}

function getTypeStyle(type) {
    const styles = {
        COMPLAINT_CREATED: "bg-blue-100 text-blue-700",
        COMPLAINT_ASSIGNED: "bg-purple-100 text-purple-700",
        STATUS_CHANGED: "bg-amber-100 text-amber-700",
        NOTE_ADDED: "bg-emerald-100 text-emerald-700",
    };

    return styles[type] || "bg-slate-100 text-slate-700";
}

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");
    const [updatingId, setUpdatingId] = useState(null);
    const [markingAll, setMarkingAll] = useState(false);

    const fetchNotifications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("notifications/");
            const data = response.data;

            const records = Array.isArray(data)
                ? data
                : Array.isArray(data.results)
                    ? data.results
                    : [];

            setNotifications(records);
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to load notifications."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const unreadCount = notifications.filter(
        (notification) => !notification.is_read
    ).length;

    const readCount = notifications.length - unreadCount;

    const filteredNotifications = useMemo(() => {
        return notifications.filter((notification) => {
            const matchesFilter =
                filter === "ALL" ||
                (filter === "UNREAD" && !notification.is_read) ||
                (filter === "READ" && notification.is_read);

            const searchText = search.toLowerCase();

            const matchesSearch = [
                notification.message,
                notification.notification_type,
                notification.complaint,
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(searchText)
                );

            return matchesFilter && matchesSearch;
        });
    }, [notifications, filter, search]);

    const markAsRead = async (notification) => {
        if (notification.is_read) return;

        try {
            setUpdatingId(notification.id);

            await api.patch(`notifications/${notification.id}/`, {
                is_read: true,
            });

            setNotifications((previous) =>
                previous.map((item) =>
                    item.id === notification.id
                        ? { ...item, is_read: true }
                        : item
                )
            );
        } catch (err) {
            alert(
                err.response?.data?.detail ||
                "Unable to update notification."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const markAllAsRead = async () => {
        const unreadNotifications = notifications.filter(
            (notification) => !notification.is_read
        );

        if (unreadNotifications.length === 0) return;

        try {
            setMarkingAll(true);

            await Promise.all(
                unreadNotifications.map((notification) =>
                    api.patch(`notifications/${notification.id}/`, {
                        is_read: true,
                    })
                )
            );

            setNotifications((previous) =>
                previous.map((item) => ({ ...item, is_read: true }))
            );
        } catch (err) {
            await fetchNotifications();

            alert(
                err.response?.data?.detail ||
                "Some notifications could not be marked as read."
            );
        } finally {
            setMarkingAll(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Notifications
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Stay updated with important support operation activities.
                    </p>
                </div>

                <button
                    onClick={markAllAsRead}
                    disabled={unreadCount === 0 || markingAll}
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {markingAll ? "Updating..." : "Mark all as read"}
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                    {
                        label: "Total Notifications",
                        value: notifications.length,
                    },
                    {
                        label: "Unread Notifications",
                        value: unreadCount,
                    },
                    {
                        label: "Read Notifications",
                        value: readCount,
                    },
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
                            Your notifications
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            Your latest notifications appear first.
                        </p>
                    </div>

                    <input
                        type="text"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search notifications..."
                        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:max-w-xs"
                    />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                    {["ALL", "UNREAD", "READ"].map((item) => (
                        <button
                            key={item}
                            onClick={() => setFilter(item)}
                            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${filter === item
                                ? "bg-slate-800 text-white"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                        >
                            {item === "ALL"
                                ? "All"
                                : item === "UNREAD"
                                    ? "Unread"
                                    : "Read"}
                        </button>
                    ))}
                </div>

                <div className="mt-6">
                    {loading ? (
                        <div className="py-12 text-center text-sm text-slate-500">
                            Loading notifications...
                        </div>
                    ) : error ? (
                        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                            {error}
                            <button
                                onClick={fetchNotifications}
                                className="ml-2 font-semibold underline"
                            >
                                Try again
                            </button>
                        </div>
                    ) : filteredNotifications.length === 0 ? (
                        <div className="py-12 text-center">
                            <p className="font-medium text-slate-700">
                                No notifications found
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                                New notifications will appear here when available.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {filteredNotifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`flex flex-col gap-4 rounded-lg px-3 py-5 transition sm:flex-row sm:items-start ${!notification.is_read
                                        ? "bg-blue-50/50"
                                        : "bg-white"
                                        }`}
                                >
                                    <div className="flex min-w-0 flex-1 gap-3">
                                        <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                                            <span className="text-sm">●</span>
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getTypeStyle(
                                                        notification.notification_type
                                                    )}`}
                                                >
                                                    {getTypeLabel(
                                                        notification.notification_type
                                                    )}
                                                </span>

                                                {!notification.is_read && (
                                                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                                                )}
                                            </div>

                                            <p className="mt-2 text-sm font-medium text-slate-800">
                                                {notification.message}
                                            </p>

                                            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                                                <span>
                                                    {formatDate(notification.created_at)}
                                                </span>

                                                {notification.complaint && (
                                                    <span>
                                                        Complaint ID: {notification.complaint}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {!notification.is_read && (
                                        <button
                                            onClick={() => markAsRead(notification)}
                                            disabled={updatingId === notification.id}
                                            className="self-start rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50 sm:shrink-0"
                                        >
                                            {updatingId === notification.id
                                                ? "Updating..."
                                                : "Mark as read"}
                                        </button>
                                    )}

                                    {notification.is_read && (
                                        <span className="self-start text-xs font-medium text-slate-400 sm:shrink-0">
                                            Read
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
