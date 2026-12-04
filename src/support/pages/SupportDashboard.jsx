/* eslint-disable no-unused-vars */
import { useCallback, useEffect, useMemo, useState } from "react";

import {
    Activity,
    AlertCircle,
    ArrowRight,
    Bell,
    CheckCircle2,
    ChevronRight,
    ClipboardList,
    Clock3,
    Menu,
    RefreshCw,
    Search,
    ShieldCheck,
    TrendingUp,
    UserRound,
} from "lucide-react";

import complaintService from "../../services/complaintService";
import customerService from "../../services/customerService";
import ComplaintDetails from "./ComplaintDetailsPage";
import NotificationsPage from "./NotificationsPage";
import Sidebar, { NAV_ITEMS } from "./Sidebar";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const getSectionFromHash = () => {
    const hash = window.location.hash.replace("#", "");
    return SECTION_IDS.includes(hash) ? hash : "dashboard";
};

const formatLabel = (value = "") =>
    value
        .toLowerCase()
        .replaceAll("_", " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

const formatDate = (dateValue) => {
    if (!dateValue) return "—";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const priorityStyles = {
    LOW: "bg-slate-100 text-slate-600",
    MEDIUM: "bg-blue-50 text-blue-700",
    HIGH: "bg-orange-50 text-orange-700",
    CRITICAL: "bg-rose-50 text-rose-700",
};

const statusStyles = {
    OPEN: "bg-amber-50 text-amber-700",
    IN_PROGRESS: "bg-violet-50 text-violet-700",
    RESOLVED: "bg-emerald-50 text-emerald-700",
    CLOSED: "bg-slate-100 text-slate-600",
};

const getInitials = (name = "") =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("") || "C";

const SupportDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    const [activeSection, setActiveSection] = useState(getSectionFromHash);
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const navigate = useCallback((section) => {
        setActiveSection(section);
        window.location.hash = section;
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    useEffect(() => {
        const onHashChange = () => {
            setActiveSection(getSectionFromHash());
        };

        window.addEventListener("hashchange", onHashChange);

        return () => {
            window.removeEventListener("hashchange", onHashChange);
        };
    }, []);

    const handleLogout = () => {
        ["access", "refresh", "token", "user"].forEach((key) => {
            localStorage.removeItem(key);
        });

        window.location.href = "/login";
    };

    const fetchComplaints = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const [complaintData, customerData] = await Promise.all([
                complaintService.getMyComplaints(),
                customerService.getCustomers(),
            ]);

            setComplaints(complaintData);
            setCustomers(customerData);
        } catch (err) {
            console.error("Failed to fetch complaints:", err);

            setError(
                err.response?.data?.detail ||
                "Unable to load complaints. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchComplaints();
    }, [fetchComplaints]);

    const getCustomerId = useCallback((complaint) => {
        return typeof complaint.customer === "object"
            ? complaint.customer?.id
            : complaint.customer;
    }, []);

    const customerLookup = useMemo(() => {
        return customers.reduce((lookup, customer) => {
            lookup[customer.id] = customer;
            return lookup;
        }, {});
    }, [customers]);

    const stats = useMemo(() => {
        const assigned = complaints.length;

        const open = complaints.filter(
            (item) => item.status === "OPEN"
        ).length;

        const inProgress = complaints.filter(
            (item) => item.status === "IN_PROGRESS"
        ).length;

        const resolved = complaints.filter(
            (item) =>
                item.status === "RESOLVED" ||
                item.status === "CLOSED"
        ).length;

        return { assigned, open, inProgress, resolved };
    }, [complaints]);

    const priorityCounts = useMemo(
        () => ({
            CRITICAL: complaints.filter(
                (item) => item.priority === "CRITICAL"
            ).length,
            HIGH: complaints.filter(
                (item) => item.priority === "HIGH"
            ).length,
            MEDIUM: complaints.filter(
                (item) => item.priority === "MEDIUM"
            ).length,
            LOW: complaints.filter(
                (item) => item.priority === "LOW"
            ).length,
        }),
        [complaints]
    );

    const pendingCount = stats.open + stats.inProgress;

    const resolutionPercentage = complaints.length
        ? Math.round((stats.resolved / complaints.length) * 100)
        : 0;

    const sidebarBadges = {
        complaints: pendingCount,
    };

    const filteredComplaints = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        if (!search) return complaints;

        return complaints.filter((complaint) => {
            const customer = customerLookup[getCustomerId(complaint)];

            return (
                complaint.title?.toLowerCase().includes(search) ||
                complaint.category?.toLowerCase().includes(search) ||
                complaint.priority?.toLowerCase().includes(search) ||
                complaint.status?.toLowerCase().includes(search) ||
                String(complaint.id).toLowerCase().includes(search) ||
                customer?.name?.toLowerCase().includes(search) ||
                customer?.email?.toLowerCase().includes(search)
            );
        });
    }, [complaints, customerLookup, getCustomerId, searchTerm]);

    const priorityItems = [
        {
            label: "Critical",
            key: "CRITICAL",
            value: priorityCounts.CRITICAL,
            color: "bg-rose-500",
        },
        {
            label: "High",
            key: "HIGH",
            value: priorityCounts.HIGH,
            color: "bg-orange-500",
        },
        {
            label: "Medium",
            key: "MEDIUM",
            value: priorityCounts.MEDIUM,
            color: "bg-blue-500",
        },
        {
            label: "Low",
            key: "LOW",
            value: priorityCounts.LOW,
            color: "bg-slate-400",
        },
    ];

    const activeItem = NAV_ITEMS.find(
        (item) => item.id === activeSection
    );

    const pageSubtitles = {
        dashboard: "Monitor your workload and customer support performance.",
        complaints: "Review and manage complaints assigned to your account.",
        notifications: "Important updates from your support workspace.",
        profile: "Your account and support workspace information.",
    };

    const renderComplaintsTable = ({
        title,
        subtitle,
        limit,
        searchable = false,
    }) => {
        const rows = limit
            ? filteredComplaints.slice(0, limit)
            : filteredComplaints;

        return (
            <section className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex min-w-0 flex-col justify-between gap-4 border-b border-slate-100 px-4 py-5 sm:px-6 lg:flex-row lg:items-center">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-base font-bold tracking-tight text-slate-900">
                                {title}
                            </h3>

                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                                {filteredComplaints.length} cases
                            </span>
                        </div>

                        <p className="mt-1.5 text-xs text-slate-500">
                            {subtitle}
                        </p>
                    </div>

                    {searchable ? (
                        <div className="relative w-full min-w-0 lg:max-w-sm">
                            <Search
                                size={16}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="search"
                                value={searchTerm}
                                onChange={(event) =>
                                    setSearchTerm(event.target.value)
                                }
                                placeholder="Search complaints, customers, ID..."
                                className="h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                            />
                        </div>
                    ) : (
                        <button
                            type="button"
                            onClick={() => navigate("complaints")}
                            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                        >
                            View all complaints
                            <ArrowRight size={15} />
                        </button>
                    )}
                </div>

                <div className="grid w-full min-w-0 grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3">
                    {rows.map((complaint) => {
                        const customer =
                            customerLookup[getCustomerId(complaint)];

                        return (
                            <button
                                type="button"
                                key={complaint.id}
                                onClick={() =>
                                    setSelectedComplaint(complaint)
                                }
                                className="flex w-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-5"
                            >
                                <div className="flex w-full min-w-0 items-start justify-between gap-3">
                                    <div className="flex min-w-0 flex-1 items-start gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                            <ClipboardList size={19} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h4 className="line-clamp-2 break-words text-sm font-bold text-slate-800">
                                                {complaint.title || "Untitled complaint"}
                                            </h4>

                                            <p className="mt-1 truncate text-[10px] text-slate-400">
                                                #{String(complaint.id).slice(-8)}
                                                {" · "}
                                                {formatLabel(complaint.category || "General")}
                                            </p>
                                        </div>
                                    </div>

                                    <ChevronRight
                                        size={17}
                                        className="shrink-0 text-slate-400"
                                    />
                                </div>

                                <div className="mt-5 flex w-full min-w-0 items-center gap-3 border-t border-slate-100 pt-4">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                                        {getInitials(customer?.name)}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-xs font-semibold text-slate-700">
                                            {customer?.name || "Unknown customer"}
                                        </p>

                                        <p className="truncate text-[10px] text-slate-400">
                                            {customer?.email || "No email available"}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    <span
                                        className={`rounded-md px-2.5 py-1.5 text-[10px] font-bold ${priorityStyles[complaint.priority] ||
                                            priorityStyles.LOW
                                            }`}
                                    >
                                        {formatLabel(complaint.priority || "LOW")}
                                    </span>

                                    <span
                                        className={`rounded-md px-2.5 py-1.5 text-[10px] font-bold ${statusStyles[complaint.status] ||
                                            statusStyles.CLOSED
                                            }`}
                                    >
                                        {formatLabel(complaint.status || "CLOSED")}
                                    </span>
                                </div>

                                <div className="mt-4 flex w-full items-center justify-between border-t border-slate-100 pt-3">
                                    <span className="text-[10px] text-slate-400">
                                        Created date
                                    </span>

                                    <span className="text-[10px] font-semibold text-slate-600">
                                        {formatDate(complaint.created_at)}
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {rows.length === 0 && (
                    <div className="px-5 py-16 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                            <ClipboardList size={25} />
                        </div>

                        <h4 className="mt-4 text-sm font-bold text-slate-800">
                            No complaints found
                        </h4>

                        <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-slate-500">
                            {searchTerm
                                ? "No complaints match your search. Try a different keyword."
                                : "There are currently no complaints assigned to your account."}
                        </p>

                        {searchTerm && (
                            <button
                                type="button"
                                onClick={() => setSearchTerm("")}
                                className="mt-4 text-xs font-semibold text-blue-700 hover:text-blue-900"
                            >
                                Clear search
                            </button>
                        )}
                    </div>
                )}

                <div className="flex min-w-0 flex-col justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
                    <p className="text-[11px] text-slate-500">
                        Showing{" "}
                        <span className="font-bold text-slate-700">
                            {rows.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-bold text-slate-700">
                            {filteredComplaints.length}
                        </span>{" "}
                        complaints
                    </p>

                    <p className="text-[10px] text-slate-400">
                        Select a complaint to view full details
                    </p>
                </div>
            </section>
        );
    };

    const renderDashboard = () => (
        <div className="w-full min-w-0 space-y-6">
            <section className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="min-w-0">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                            Support workspace active
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Overview
                    </h1>

                    <p className="mt-1.5 text-sm text-slate-500">
                        Here is the current status of your assigned customer cases.
                    </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock3 size={15} />
                    <span>
                        {new Date().toLocaleDateString("en-IN", {
                            weekday: "long",
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                        })}
                    </span>
                </div>
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard
                    label="Assigned complaints"
                    value={stats.assigned}
                    detail="Total cases assigned to you"
                    icon={ClipboardList}
                    tone="blue"
                />

                <MetricCard
                    label="Open complaints"
                    value={stats.open}
                    detail="Awaiting initial action"
                    icon={AlertCircle}
                    tone="amber"
                />

                <MetricCard
                    label="In progress"
                    value={stats.inProgress}
                    detail="Currently being handled"
                    icon={Activity}
                    tone="violet"
                />

                <MetricCard
                    label="Resolved complaints"
                    value={stats.resolved}
                    detail="Resolved or closed cases"
                    icon={CheckCircle2}
                    tone="emerald"
                />
            </section>

            <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-5">
                <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-3">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">
                                Workload performance
                            </h3>
                            <p className="mt-1 text-xs text-slate-500">
                                Progress across your assigned complaints
                            </p>
                        </div>

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                            <TrendingUp size={18} />
                        </div>
                    </div>

                    <div className="mt-7 flex min-w-0 flex-col gap-6 sm:flex-row sm:items-center">
                        <div className="flex shrink-0 items-center gap-4">
                            <div
                                className="relative flex h-28 w-28 items-center justify-center rounded-full"
                                style={{
                                    background: `conic-gradient(#10b981 ${resolutionPercentage * 3.6}deg, #e2e8f0 0deg)`,
                                }}
                            >
                                <div className="flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full bg-white">
                                    <span className="text-2xl font-bold tracking-tight text-slate-900">
                                        {resolutionPercentage}%
                                    </span>
                                    <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                                        Resolved
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="mb-4">
                                <p className="text-sm font-bold text-slate-800">
                                    Resolution progress
                                </p>
                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Percentage of assigned complaints that have been resolved or closed.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <WorkloadRow
                                    label="Resolved"
                                    value={stats.resolved}
                                    total={stats.assigned}
                                    color="bg-emerald-500"
                                />
                                <WorkloadRow
                                    label="In progress"
                                    value={stats.inProgress}
                                    total={stats.assigned}
                                    color="bg-violet-500"
                                />
                                <WorkloadRow
                                    label="Open"
                                    value={stats.open}
                                    total={stats.assigned}
                                    color="bg-amber-500"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-7 grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 pt-5">
                        <div className="px-2 first:pl-0">
                            <p className="text-xl font-bold text-slate-900">
                                {stats.assigned}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Total assigned
                            </p>
                        </div>

                        <div className="px-4">
                            <p className="text-xl font-bold text-amber-600">
                                {pendingCount}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Pending workload
                            </p>
                        </div>

                        <div className="px-4">
                            <p className="text-xl font-bold text-emerald-600">
                                {stats.resolved}
                            </p>
                            <p className="mt-1 text-[10px] text-slate-500">
                                Completed
                            </p>
                        </div>
                    </div>
                </div>

                <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">
                                Priority distribution
                            </h3>
                            <p className="mt-1 text-xs text-slate-500">
                                Cases by urgency level
                            </p>
                        </div>

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                            <Activity size={18} />
                        </div>
                    </div>

                    <div className="mt-7 space-y-5">
                        {priorityItems.map((item) => {
                            const percentage = stats.assigned
                                ? (item.value / stats.assigned) * 100
                                : 0;

                            return (
                                <div key={item.key}>
                                    <div className="mb-2 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className={`h-2 w-2 rounded-full ${item.color}`} />
                                            <span className="text-xs font-medium text-slate-600">
                                                {item.label}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-bold text-slate-800">
                                                {item.value}
                                            </span>
                                            <span className="w-9 text-right text-[10px] text-slate-400">
                                                {Math.round(percentage)}%
                                            </span>
                                        </div>
                                    </div>

                                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-7 rounded-lg border border-amber-100 bg-amber-50/70 p-3">
                        <div className="flex items-start gap-2.5">
                            <AlertCircle
                                size={16}
                                className="mt-0.5 shrink-0 text-amber-600"
                            />
                            <p className="text-[11px] leading-5 text-amber-800">
                                Review critical and high-priority cases first to help address urgent customer issues.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {renderComplaintsTable({
                title: "Recent assigned complaints",
                subtitle: "The latest cases assigned to your support account.",
                limit: 5,
            })}
        </div>
    );

    const renderProfile = () => (
        <div className="w-full min-w-0 max-w-3xl space-y-5">
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 bg-slate-50 px-6 py-5">
                    <h3 className="text-sm font-bold text-slate-900">
                        Staff profile
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                        Your support workspace account information.
                    </p>
                </div>

                <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                        <UserRound size={30} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            Support Staff
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            Complaint Management Team
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                            <ShieldCheck size={12} />
                            Support access
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-slate-100 bg-slate-50/50 p-5 sm:grid-cols-3">
                    <ProfileMetric
                        label="Assigned cases"
                        value={stats.assigned}
                    />
                    <ProfileMetric
                        label="Pending cases"
                        value={pendingCount}
                    />
                    <ProfileMetric
                        label="Resolution rate"
                        value={`${resolutionPercentage}%`}
                    />
                </div>
            </section>
        </div>
    );

    const renderContent = () => {
        if (activeSection === "notifications") {
            return <NotificationsPage />;
        }

        if (loading) {
            return (
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white">
                    <RefreshCw
                        size={25}
                        className="animate-spin text-blue-600"
                    />
                    <p className="mt-4 text-sm font-semibold text-slate-800">
                        Loading support workspace
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        Retrieving complaints and customer information.
                    </p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="rounded-xl border border-rose-200 bg-white p-6 shadow-sm">
                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-rose-50 p-2.5 text-rose-600">
                            <AlertCircle size={20} />
                        </div>

                        <div>
                            <h3 className="text-sm font-bold text-slate-900">
                                Unable to load workspace
                            </h3>
                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={fetchComplaints}
                                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                            >
                                <RefreshCw size={14} />
                                Retry
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        if (activeSection === "complaints") {
            return renderComplaintsTable({
                title: "My complaints",
                subtitle: "All customer complaints currently assigned to you.",
                searchable: true,
            });
        }

        if (activeSection === "profile") {
            return renderProfile();
        }

        return renderDashboard();
    };

    return (
        <div className="min-h-screen w-full overflow-x-clip bg-[#f5f7fb]">
            <Sidebar
                activeSection={activeSection}
                onNavigate={navigate}
                badges={sidebarBadges}
                collapsed={collapsed}
                onToggleCollapse={() =>
                    setCollapsed((value) => !value)
                }
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
                onLogout={handleLogout}
            />

            <div
                className={`box-border min-h-screen w-full min-w-0 transition-[padding] duration-300 ${collapsed ? "md:pl-[76px]" : "md:pl-[250px]"
                    }`}
            >
                <header className="sticky top-0 z-20 flex h-[68px] w-full min-w-0 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open navigation"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 md:hidden"
                        >
                            <Menu size={19} />
                        </button>

                        <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <span className="hidden text-xs text-slate-400 sm:inline">
                                    Support
                                </span>
                                <ChevronRight
                                    size={13}
                                    className="hidden text-slate-300 sm:block"
                                />
                                <h2 className="truncate text-sm font-bold text-slate-900">
                                    {activeItem?.label || "Overview"}
                                </h2>
                            </div>

                            <p className="mt-0.5 hidden truncate text-[10px] text-slate-400 sm:block">
                                {pageSubtitles[activeSection]}
                            </p>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                        <button
                            type="button"
                            onClick={() => navigate("notifications")}
                            aria-label="Open notifications"
                            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-blue-700"
                        >
                            <Bell size={19} />
                        </button>

                        <div className="hidden h-8 w-px bg-slate-200 sm:block" />

                        <button
                            type="button"
                            onClick={() => navigate("profile")}
                            className="flex items-center gap-2.5 rounded-lg p-1 transition hover:bg-slate-50"
                            aria-label="Open staff profile"
                        >
                            <div className="hidden text-right sm:block">
                                <p className="text-xs font-semibold text-slate-800">
                                    Support Staff
                                </p>
                                <p className="mt-0.5 text-[10px] text-slate-400">
                                    Support team
                                </p>
                            </div>

                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
                                S
                            </div>
                        </button>
                    </div>
                </header>

                <main className="mx-auto box-border w-full min-w-0 max-w-[1600px] space-y-6 p-4 sm:p-6 lg:p-8">
                    {renderContent()}

                    <footer className="flex min-w-0 flex-col justify-between gap-2 border-t border-slate-200 pt-4 text-[10px] text-slate-400 sm:flex-row sm:items-center">
                        <p>
                            © {new Date().getFullYear()} ComplaintCare. All rights reserved.
                        </p>

                        <p className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Support workspace
                        </p>
                    </footer>
                </main>
            </div>

            {selectedComplaint && (
                <ComplaintDetails
                    complaint={selectedComplaint}
                    customer={customers.find(
                        (item) =>
                            String(item.id) ===
                            String(getCustomerId(selectedComplaint))
                    )}
                    onClose={() => setSelectedComplaint(null)}
                    onUpdated={(updatedComplaint) => {
                        setComplaints((previous) =>
                            previous.map((item) =>
                                item.id === updatedComplaint.id
                                    ? updatedComplaint
                                    : item
                            )
                        );

                        setSelectedComplaint(updatedComplaint);
                    }}
                />
            )}
        </div>
    );
};

const MetricCard = ({ label, value, detail, icon: Icon, tone }) => {
    const tones = {
        blue: {
            icon: "bg-blue-50 text-blue-700",
            marker: "bg-blue-500",
        },
        amber: {
            icon: "bg-amber-50 text-amber-700",
            marker: "bg-amber-500",
        },
        violet: {
            icon: "bg-violet-50 text-violet-700",
            marker: "bg-violet-500",
        },
        emerald: {
            icon: "bg-emerald-50 text-emerald-700",
            marker: "bg-emerald-500",
        },
    };

    const style = tones[tone] || tones.blue;

    return (
        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">
                        {label}
                    </p>

                    <p className="mt-3 text-[30px] font-bold leading-none tracking-tight text-slate-900">
                        {value}
                    </p>
                </div>

                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${style.icon}`}>
                    <Icon size={19} />
                </div>
            </div>

            <div className="mt-5 flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${style.marker}`} />
                <p className="text-[10px] text-slate-400">
                    {detail}
                </p>
            </div>
        </div>
    );
};

const WorkloadRow = ({ label, value, total, color }) => {
    const percentage = total
        ? Math.round((value / total) * 100)
        : 0;

    return (
        <div>
            <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-600">
                    {label}
                </span>
                <span className="text-[11px] font-semibold text-slate-700">
                    {value}
                </span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${color}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

const ProfileMetric = ({ label, value }) => (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-[10px] font-medium text-slate-500">
            {label}
        </p>
        <p className="mt-2 text-xl font-bold text-slate-900">
            {value}
        </p>
    </div>
);

export default SupportDashboard;