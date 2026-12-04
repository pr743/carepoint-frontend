
import { useEffect, useMemo, useState } from "react";
import {
    Bell,
    CheckCircle2,
    Clock3,
    Loader2,
    AlertCircle,
    Check,
    RefreshCw,
    Inbox,
    ArrowRight,
    CircleDot,
} from "lucide-react";

import api from "../../services/api";

const NotificationsPage = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);
    const [activeFilter, setActiveFilter] = useState("all");

    const fetchNotifications = async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await api.get("notifications/");

            const data = Array.isArray(response.data)
                ? response.data
                : response.data.results || [];

            setNotifications(
                [...data].sort(
                    (a, b) =>
                        new Date(b.created_at) -
                        new Date(a.created_at)
                )
            );
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to load notifications. Please try again."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const unreadCount = notifications.filter(
        (item) => !item.is_read
    ).length;

    const readCount = notifications.length - unreadCount;

    const filteredNotifications = useMemo(() => {
        if (activeFilter === "unread") {
            return notifications.filter((item) => !item.is_read);
        }

        if (activeFilter === "read") {
            return notifications.filter((item) => item.is_read);
        }

        return notifications;
    }, [notifications, activeFilter]);

    const markAsRead = async (notificationId) => {
        try {
            setUpdatingId(notificationId);
            setError("");

            await api.patch(
                `notifications/${notificationId}/`,
                { is_read: true }
            );

            setNotifications((previous) =>
                previous.map((item) =>
                    item.id === notificationId
                        ? { ...item, is_read: true }
                        : item
                )
            );
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to update notification."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const formatDate = (dateValue) => {
        if (!dateValue) return "—";

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const filterOptions = [
        { id: "all", label: "All notifications", count: notifications.length },
        { id: "unread", label: "Unread", count: unreadCount },
        { id: "read", label: "Read", count: readCount },
    ];

    return (
        <section
            id="notifications"
            className="space-y-6"
        >

            <div className="relative overflow-hidden rounded-2xl bg-slate-950 px-6 py-7 text-white shadow-lg sm:px-8">
                <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />

                <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-4">
                        <div className="rounded-2xl border border-white/10 bg-white/10 p-3.5">
                            <Bell className="h-6 w-6 text-blue-300" />
                        </div>

                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                                Support workspace
                            </p>

                            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                Notifications
                            </h1>

                            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">
                                Stay informed about complaint assignments,
                                status changes, and important support updates.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => fetchNotifications(true)}
                        disabled={refreshing || loading}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <RefreshCw
                            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""
                                }`}
                        />
                        Refresh
                    </button>
                </div>
            </div>


            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Total notifications
                            </p>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                                {notifications.length}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-100 p-3">
                            <Inbox className="h-5 w-5 text-slate-600" />
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-slate-400">
                        All received updates
                    </p>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-blue-700">
                                Unread notifications
                            </p>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-blue-900">
                                {unreadCount}
                            </p>
                        </div>

                        <div className="rounded-xl bg-blue-100 p-3">
                            <Bell className="h-5 w-5 text-blue-700" />
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-blue-600">
                        Updates requiring your attention
                    </p>
                </div>

                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-emerald-700">
                                Read notifications
                            </p>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-900">
                                {readCount}
                            </p>
                        </div>

                        <div className="rounded-xl bg-emerald-100 p-3">
                            <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-emerald-600">
                        Updates already reviewed
                    </p>
                </div>
            </div>


            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 px-5 py-5 sm:px-6">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                Your activity feed
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Review and manage your latest updates.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {filterOptions.map((option) => (
                                <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => setActiveFilter(option.id)}
                                    className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition ${activeFilter === option.id
                                        ? "bg-slate-900 text-white shadow-sm"
                                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                        }`}
                                >
                                    {option.label}
                                    <span
                                        className={`rounded-md px-1.5 py-0.5 text-[10px] ${activeFilter === option.id
                                            ? "bg-white/15 text-white"
                                            : "bg-slate-100 text-slate-500"
                                            }`}
                                    >
                                        {option.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="mx-5 mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:mx-6">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                        <div className="flex-1">
                            <p className="font-semibold">
                                Notification error
                            </p>
                            <p className="mt-1">{error}</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => fetchNotifications()}
                            className="shrink-0 font-semibold underline"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {loading ? (
                    <div className="flex flex-col items-center justify-center px-5 py-16">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                        <p className="mt-4 text-sm font-medium text-slate-600">
                            Loading your notifications...
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Retrieving your latest support updates
                        </p>
                    </div>
                ) : filteredNotifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                        <div className="rounded-2xl bg-slate-100 p-4">
                            <Bell className="h-8 w-8 text-slate-400" />
                        </div>

                        <h3 className="mt-5 text-base font-bold text-slate-800">
                            {notifications.length === 0
                                ? "No notifications yet"
                                : `No ${activeFilter} notifications`}
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                            {notifications.length === 0
                                ? "When a complaint is assigned or updated, the notification will appear here."
                                : "There are no notifications in this category right now."}
                        </p>

                        {activeFilter !== "all" && (
                            <button
                                type="button"
                                onClick={() => setActiveFilter("all")}
                                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
                            >
                                View all notifications
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {filteredNotifications.map((item) => (
                            <article
                                key={item.id}
                                className={`group relative px-5 py-5 transition hover:bg-slate-50/80 sm:px-6 ${!item.is_read ? "bg-blue-50/30" : "bg-white"
                                    }`}
                            >
                                {!item.is_read && (
                                    <div className="absolute bottom-4 left-0 top-4 w-1 rounded-r-full bg-blue-600" />
                                )}

                                <div className="flex items-start gap-4">
                                    <div
                                        className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.is_read
                                            ? "bg-slate-100 text-slate-500"
                                            : "bg-blue-100 text-blue-700"
                                            }`}
                                    >
                                        {item.is_read ? (
                                            <CheckCircle2 className="h-5 w-5" />
                                        ) : (
                                            <Bell className="h-5 w-5" />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-sm font-semibold leading-6 text-slate-900">
                                                {item.message}
                                            </h3>

                                            {!item.is_read && (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                                                    <CircleDot className="h-2.5 w-2.5" />
                                                    New
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                                            <span className="inline-flex items-center gap-1.5">
                                                <Clock3 className="h-3.5 w-3.5" />
                                                {formatDate(item.created_at)}
                                            </span>

                                            {item.complaint && (
                                                <span className="font-medium text-slate-500">
                                                    Complaint ID: {item.complaint}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {!item.is_read && (
                                        <button
                                            type="button"
                                            onClick={() => markAsRead(item.id)}
                                            disabled={updatingId === item.id}
                                            title="Mark notification as read"
                                            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {updatingId === item.id ? (
                                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                            ) : (
                                                <Check className="h-3.5 w-3.5" />
                                            )}
                                            <span className="hidden sm:inline">
                                                Mark as read
                                            </span>
                                        </button>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {!loading && notifications.length > 0 && (
                    <div className="border-t border-slate-200 bg-slate-50 px-5 py-3 sm:px-6">
                        <p className="text-xs text-slate-500">
                            Showing{" "}
                            <span className="font-semibold text-slate-700">
                                {filteredNotifications.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold text-slate-700">
                                {notifications.length}
                            </span>{" "}
                            notifications
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default NotificationsPage;
