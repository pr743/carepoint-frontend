/* eslint-disable no-unused-vars */
import { useCallback, useEffect, useState } from "react";
import {
    Activity,
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Calendar,
    CheckCircle2,
    ChevronDown,
    ChevronRight,
    CircleDot,
    ClipboardList,
    Clock3,
    FileText,
    Flag,
    Headphones,
    LayoutDashboard,
    Loader2,
    LogOut,
    Mail,
    Menu,
    MessageSquareText,
    Plus,
    PlusCircle,
    RefreshCw,
    ShieldCheck,
    Tag,
    UserCheck,
    UserCircle,
    UserRound,
    X,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import complaintService from "../../services/complaintService";



const MENU_ITEMS = [
    {
        id: "overview",
        label: "Overview",
        icon: LayoutDashboard,
        subtitle: "A summary of your service requests.",
    },
    {
        id: "submit",
        label: "New Complaint",
        icon: PlusCircle,
        subtitle: "Tell us about the issue you are experiencing.",
    },
    {
        id: "complaints",
        label: "My Complaints",
        icon: ClipboardList,
        subtitle: "Monitor your submitted service requests.",
    },
    {
        id: "profile",
        label: "My Profile",
        icon: UserCircle,
        subtitle: "Your account information.",
    },
];

const CATEGORIES = [
    "Technical Support",
    "Billing",
    "Account Support",
    "Service Issue",
    "Other",
];

const EMPTY_FORM = { title: "", category: "", description: "" };

const STATUS_LABELS = {
    OPEN: "Open",
    IN_PROGRESS: "In Progress",
    RESOLVED: "Resolved",
    CLOSED: "Closed",
};

const STATUS_STYLES = {
    OPEN: "bg-amber-50 text-amber-700 ring-amber-200",
    IN_PROGRESS: "bg-blue-50 text-blue-700 ring-blue-200",
    RESOLVED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    CLOSED: "bg-slate-100 text-slate-600 ring-slate-200",
};

const getStatusLabel = (status) => STATUS_LABELS[status] || status || "Unknown";

const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const formatDateTime = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const ACTIVITY_LABELS = {
    CREATED: "Complaint Submitted",
    ASSIGNED: "Complaint Assigned",
    STATUS_CHANGED: "Status Updated",
    NOTE_ADDED: "Staff Update",
};

const ACTIVITY_ICONS = {
    CREATED: CheckCircle2,
    ASSIGNED: UserCheck,
    STATUS_CHANGED: RefreshCw,
    NOTE_ADDED: MessageSquareText,
};

const getActivityText = (activity) => {
    if (activity.activity_type === "STATUS_CHANGED") {
        return `Status changed from ${getStatusLabel(activity.old_value)} to ${getStatusLabel(activity.new_value)}.`;
    }

    if (activity.activity_type === "NOTE_ADDED") {
        return "The support team added an investigation update.";
    }

    return activity.description;
};



const SidebarBody = ({
    activeTab,
    onChange,
    username,
    initial,
    onLogout,
    loggingOut,
    mobile = false,
    onClose,
}) => (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#101a2d] text-white">

        <div className="flex h-[72px] shrink-0 items-center gap-3 border-b border-white/10 px-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-900/40">
                <Headphones size={20} />
            </div>

            <div className="min-w-0 flex-1">
                <h1 className="text-[17px] font-bold tracking-wide">CarePoint</h1>
                <p className="text-[11px] text-slate-400">Customer Service Portal</p>
            </div>

            {mobile && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close menu"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                    <X size={20} />
                </button>
            )}
        </div>


        <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
                Workspace
            </p>

            <nav className="space-y-1.5 pb-4">
                {MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => onChange(item.id)}
                            aria-current={active ? "page" : undefined}
                            className={`flex h-12 w-full items-center gap-4 rounded-xl px-4 text-left text-sm transition ${active
                                ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-950/40"
                                : "font-medium text-slate-400 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            <Icon size={19} className="shrink-0" />
                            <span className="truncate">{item.label}</span>
                        </button>
                    );
                })}
            </nav>
        </div>


        <div className="mx-4 mb-4 hidden shrink-0 rounded-xl border border-white/10 bg-white/5 p-4 [@media(min-height:760px)]:block">
            <p className="text-xs font-semibold text-white">Need assistance?</p>
            <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                Submit a complaint and our support team will help you.
            </p>
            <button
                type="button"
                onClick={() => onChange("submit")}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition hover:text-blue-300"
            >
                Create a request
                <ArrowRight size={13} />
            </button>
        </div>


        <div className="shrink-0 border-t border-white/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500 font-bold">
                    {initial}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{username}</p>
                    <p className="truncate text-[11px] text-slate-400">
                        Customer Account
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onLogout}
                    disabled={loggingOut}
                    aria-label="Logout"
                    title="Logout"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white shadow-sm transition hover:bg-red-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loggingOut ? (
                        <Loader2 size={18} className="animate-spin" />
                    ) : (
                        <LogOut size={18} />
                    )}
                </button>
            </div>
        </div>
    </div>
);



const StatusBadge = ({ status }) => (
    <span
        className={`inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-[10px] font-bold ring-1 ${STATUS_STYLES[status] || STATUS_STYLES.CLOSED
            }`}
    >
        {getStatusLabel(status)}
    </span>
);

const StatCard = ({ label, value, note, icon: Icon, tone }) => {
    const tones = {
        blue: "bg-blue-50 text-blue-600",
        amber: "bg-amber-50 text-amber-600",
        violet: "bg-violet-50 text-violet-600",
        emerald: "bg-emerald-50 text-emerald-600",
    };

    return (
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">{label}</p>
                    <p className="mt-3 text-[28px] font-bold leading-none tracking-tight text-slate-900">
                        {value}
                    </p>
                </div>

                <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tones[tone] || tones.blue}`}
                >
                    <Icon size={20} />
                </div>
            </div>

            <p className="mt-4 text-[11px] text-slate-400">{note}</p>
        </div>
    );
};

const ComplaintCard = ({ complaint, onOpen }) => (
    <button
        type="button"
        onClick={() => onOpen(complaint.id)}
        className="flex w-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
    >
        <div className="flex min-w-0 items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <ClipboardList size={19} />
                </div>

                <div className="min-w-0">
                    <p className="line-clamp-2 break-words text-sm font-bold text-slate-800">
                        {complaint.title}
                    </p>
                    <p className="mt-1 truncate text-[11px] text-slate-400">
                        #{complaint.id}
                    </p>
                </div>
            </div>

            <ChevronRight size={17} className="mt-1 shrink-0 text-slate-300" />
        </div>

        <div className="mt-4">
            <StatusBadge status={complaint.status} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
            <div className="flex min-w-0 items-center gap-2">
                <Tag size={14} className="shrink-0 text-slate-400" />
                <p className="truncate text-xs font-medium text-slate-600">
                    {complaint.category || "—"}
                </p>
            </div>

            <div className="flex min-w-0 items-center gap-2">
                <Calendar size={14} className="shrink-0 text-slate-400" />
                <p className="truncate text-xs font-medium text-slate-600">
                    {formatDate(complaint.created_at)}
                </p>
            </div>
        </div>
    </button>
);

const ComplaintGrid = ({ items, onOpen }) => (
    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3">
        {items.map((complaint) => (
            <ComplaintCard key={complaint.id} complaint={complaint} onOpen={onOpen} />
        ))}
    </div>
);

const LoadingBlock = ({ text }) => (
    <div className="px-5 py-14 text-center">
        <Loader2 size={26} className="mx-auto animate-spin text-blue-600" />
        <p className="mt-4 text-sm font-semibold text-slate-800">{text}</p>
    </div>
);

const ErrorBlock = ({ text, onRetry }) => (
    <div className="px-5 py-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <AlertCircle size={22} />
        </div>
        <p className="mt-4 text-sm text-red-600">{text}</p>
        <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700"
        >
            <RefreshCw size={14} />
            Try again
        </button>
    </div>
);

const EmptyBlock = ({ onCreate }) => (
    <div className="px-5 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <ClipboardList size={26} />
        </div>
        <h4 className="mt-4 text-sm font-bold text-slate-800">No complaints yet</h4>
        <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-slate-500">
            You have not submitted any complaints yet.
        </p>
        <button
            type="button"
            onClick={onCreate}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700"
        >
            <Plus size={15} />
            Create new complaint
        </button>
    </div>
);

const InfoItem = ({ icon: Icon, label, children }) => (
    <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
            <Icon size={16} />
        </div>
        <div className="min-w-0">
            <p className="text-[11px] text-slate-400">{label}</p>
            <div className="mt-0.5 break-words text-sm font-semibold text-slate-800">
                {children}
            </div>
        </div>
    </div>
);


const CustomerDashboard = () => {
    const { user, logout } = useAuth();

    const [activeTab, setActiveTab] = useState("overview");
    const [mobileMenu, setMobileMenu] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const [complaints, setComplaints] = useState([]);
    const [loadingComplaints, setLoadingComplaints] = useState(true);
    const [complaintError, setComplaintError] = useState("");

    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [detailError, setDetailError] = useState("");

    const [activities, setActivities] = useState([]);
    const [loadingActivities, setLoadingActivities] = useState(false);
    const [activityError, setActivityError] = useState("");

    const [formData, setFormData] = useState(EMPTY_FORM);
    const [submitting, setSubmitting] = useState(false);
    const [formMessage, setFormMessage] = useState({ type: "", text: "" });

    const username = user?.username || "Customer";
    const initial = username.charAt(0).toUpperCase();

    const loadComplaints = useCallback(async () => {
        try {
            setLoadingComplaints(true);
            setComplaintError("");

            const data = await complaintService.getMyComplaints();
            setComplaints(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load complaints:", error);
            setComplaintError("Unable to load your complaints. Please try again.");
        } finally {
            setLoadingComplaints(false);
        }
    }, []);

    useEffect(() => {
        loadComplaints();
    }, [loadComplaints]);


    useEffect(() => {
        if (!mobileMenu) return undefined;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (event) => {
            if (event.key === "Escape") setMobileMenu(false);
        };
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [mobileMenu]);

    const changeTab = (tab) => {
        setActiveTab(tab);
        setMobileMenu(false);
        setFormMessage({ type: "", text: "" });
        setSelectedComplaint(null);
        setDetailError("");
        setActivities([]);
        setActivityError("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };


    const openComplaint = async (complaintId) => {
        setActiveTab("complaints");
        setMobileMenu(false);
        setFormMessage({ type: "", text: "" });
        window.scrollTo({ top: 0, behavior: "smooth" });

        try {
            setLoadingDetail(true);
            setDetailError("");
            setSelectedComplaint(null);
            setActivities([]);
            setLoadingActivities(true);
            setActivityError("");

            const complaintData = await complaintService.getComplaintById(complaintId);
            setSelectedComplaint(complaintData);

            try {
                const activityData =
                    await complaintService.getComplaintActivities(complaintId);
                setActivities(Array.isArray(activityData) ? activityData : []);
            } catch (error) {
                console.error("Failed to load complaint activities:", error);
                setActivityError("Unable to load complaint activity history.");
            } finally {
                setLoadingActivities(false);
            }
        } catch (error) {
            console.error("Failed to load complaint details:", error);
            setDetailError("Unable to load complaint details. Please try again.");
            setLoadingActivities(false);
        } finally {
            setLoadingDetail(false);
        }
    };

    const handleComplaintSubmit = async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setFormMessage({ type: "", text: "" });

        try {
            await complaintService.createComplaint(formData);
            setFormData(EMPTY_FORM);
            await loadComplaints();

            setFormMessage({
                type: "success",
                text: "Your complaint has been submitted successfully.",
            });
        } catch (error) {
            console.error("Complaint submission failed:", error);

            const errorData = error.response?.data;
            const message =
                errorData?.detail ||
                errorData?.title?.[0] ||
                errorData?.category?.[0] ||
                errorData?.description?.[0] ||
                "Unable to submit your complaint. Please try again.";

            setFormMessage({ type: "error", text: message });
        } finally {
            setSubmitting(false);
        }
    };

    const handleLogout = async () => {
        try {
            setLoggingOut(true);
            await logout();
        } catch (error) {
            console.error("Logout failed:", error);
            setLoggingOut(false);
        }
    };

    const totalComplaints = complaints.length;
    const openCount = complaints.filter((item) => item.status === "OPEN").length;
    const progressCount = complaints.filter(
        (item) => item.status === "IN_PROGRESS"
    ).length;
    const resolvedCount = complaints.filter((item) =>
        ["RESOLVED", "CLOSED"].includes(item.status)
    ).length;

    const stats = [
        {
            label: "Total complaints",
            value: totalComplaints,
            note: "All submitted requests",
            icon: ClipboardList,
            tone: "blue",
        },
        {
            label: "Open",
            value: openCount,
            note: "Waiting for review",
            icon: Clock3,
            tone: "amber",
        },
        {
            label: "In progress",
            value: progressCount,
            note: "Currently being handled",
            icon: Activity,
            tone: "violet",
        },
        {
            label: "Resolved",
            value: resolvedCount,
            note: "Successfully completed",
            icon: CheckCircle2,
            tone: "emerald",
        },
    ];

    const activeItem = MENU_ITEMS.find((item) => item.id === activeTab);

    const inputClass =
        "w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";



    const renderOverview = () => (
        <div className="space-y-6">
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#173b78] via-[#2455a3] to-[#3979dc] p-6 text-white shadow-xl shadow-blue-900/10 sm:p-9">
                <div className="relative z-10 max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[2px]">
                        <ShieldCheck size={13} />
                        CUSTOMER WORKSPACE
                    </span>

                    <h2 className="mt-5 break-words text-2xl font-bold leading-tight sm:text-4xl">
                        Welcome back, {username}.
                    </h2>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100">
                        Manage your service requests, follow complaint progress, and stay
                        connected with our support team.
                    </p>

                    <button
                        type="button"
                        onClick={() => changeTab("submit")}
                        className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-blue-800 shadow-md transition hover:-translate-y-0.5 hover:bg-blue-50"
                    >
                        <Plus size={17} />
                        Create new complaint
                    </button>
                </div>

                <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border-[45px] border-white/5" />
                <div className="pointer-events-none absolute -bottom-36 right-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
            </section>

            <section className="min-w-0">
                <div className="mb-4">
                    <h3 className="text-lg font-bold text-slate-900">Complaint overview</h3>
                    <p className="mt-1 text-xs text-slate-400">
                        A summary of your service requests
                    </p>
                </div>

                <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => (
                        <StatCard
                            key={stat.label}
                            label={stat.label}
                            value={loadingComplaints ? "—" : stat.value}
                            note={stat.note}
                            icon={stat.icon}
                            tone={stat.tone}
                        />
                    ))}
                </div>
            </section>

            <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
                    <div className="min-w-0">
                        <h3 className="text-base font-bold text-slate-900">
                            Recent complaints
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                            Your latest service requests
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => changeTab("complaints")}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                        View all
                        <ArrowRight size={15} />
                    </button>
                </div>

                {loadingComplaints ? (
                    <LoadingBlock text="Loading complaints" />
                ) : complaintError ? (
                    <ErrorBlock text={complaintError} onRetry={loadComplaints} />
                ) : complaints.length === 0 ? (
                    <EmptyBlock onCreate={() => changeTab("submit")} />
                ) : (
                    <ComplaintGrid items={complaints.slice(0, 3)} onOpen={openComplaint} />
                )}
            </section>
        </div>
    );

    const renderSubmit = () => (
        <section className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <PlusCircle size={21} />
                </div>

                <div className="min-w-0">
                    <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                        Create a complaint
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                        Tell us about the issue you are experiencing.
                    </p>
                </div>
            </div>

            <form onSubmit={handleComplaintSubmit} className="space-y-5 p-5 sm:p-8">
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Complaint title
                    </label>
                    <div className="relative">
                        <FileText
                            size={17}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            type="text"
                            required
                            maxLength={200}
                            value={formData.title}
                            onChange={(event) =>
                                setFormData({ ...formData, title: event.target.value })
                            }
                            placeholder="Enter your complaint title"
                            className={`${inputClass} h-12 pl-11`}
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Complaint category
                    </label>
                    <div className="relative">
                        <Tag
                            size={17}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <select
                            required
                            value={formData.category}
                            onChange={(event) =>
                                setFormData({ ...formData, category: event.target.value })
                            }
                            className={`${inputClass} h-12 appearance-none pl-11 pr-10`}
                        >
                            <option value="">Select a category</option>
                            {CATEGORIES.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                        <ChevronDown
                            size={17}
                            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Complaint description
                    </label>
                    <textarea
                        required
                        rows={6}
                        value={formData.description}
                        onChange={(event) =>
                            setFormData({ ...formData, description: event.target.value })
                        }
                        placeholder="Explain your issue in detail..."
                        className={`${inputClass} resize-y py-3`}
                    />
                </div>

                {formMessage.text && (
                    <div
                        role={formMessage.type === "success" ? "status" : "alert"}
                        className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${formMessage.type === "success"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                            : "border-red-200 bg-red-50 text-red-700"
                            }`}
                    >
                        {formMessage.type === "success" ? (
                            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                        ) : (
                            <AlertCircle size={18} className="mt-0.5 shrink-0" />
                        )}
                        <p className="min-w-0 flex-1 break-words">{formMessage.text}</p>
                    </div>
                )}

                <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        {submitting ? (
                            <>
                                <Loader2 size={17} className="animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                <Plus size={17} />
                                Submit complaint
                            </>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setFormData(EMPTY_FORM);
                            setFormMessage({ type: "", text: "" });
                        }}
                        className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto"
                    >
                        Clear form
                    </button>
                </div>
            </form>
        </section>
    );

    const renderComplaintDetail = () => (
        <div className="min-w-0 space-y-5 p-4 sm:p-7">
            <button
                type="button"
                onClick={() => {
                    setSelectedComplaint(null);
                    setActivities([]);
                    setActivityError("");
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
            >
                <ArrowLeft size={16} />
                Back to my complaints
            </button>

            <div className="min-w-0 rounded-2xl border border-slate-200 p-5 sm:p-7">
                <div className="flex min-w-0 flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                        <p className="break-all text-xs text-slate-400">
                            Complaint ID: #{selectedComplaint.id}
                        </p>
                        <h3 className="mt-2 break-words text-xl font-bold text-slate-900">
                            {selectedComplaint.title}
                        </h3>
                    </div>

                    <StatusBadge status={selectedComplaint.status} />
                </div>

                <div className="mt-7 grid grid-cols-1 gap-5 border-b border-slate-100 pb-6 sm:grid-cols-2">
                    <InfoItem icon={Tag} label="Category">
                        {selectedComplaint.category || "—"}
                    </InfoItem>
                    <InfoItem icon={Flag} label="Priority">
                        {selectedComplaint.priority || "Not available"}
                    </InfoItem>
                    <InfoItem icon={Calendar} label="Submitted on">
                        {formatDate(selectedComplaint.created_at)}
                    </InfoItem>
                    <InfoItem icon={RefreshCw} label="Last updated">
                        {formatDate(selectedComplaint.updated_at)}
                    </InfoItem>
                </div>

                <div className="pt-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Complaint description
                    </p>
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                        {selectedComplaint.description}
                    </p>
                </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-slate-200 p-5 sm:p-7">
                <h3 className="text-lg font-bold text-slate-900">
                    Complaint status history
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                    Track the progress and updates of your complaint.
                </p>

                {loadingActivities ? (
                    <LoadingBlock text="Loading activity history" />
                ) : activityError ? (
                    <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                        <AlertCircle size={16} className="shrink-0" />
                        <span>{activityError}</span>
                        <button
                            type="button"
                            onClick={() => openComplaint(selectedComplaint.id)}
                            className="font-bold text-blue-600 hover:underline"
                        >
                            Try again
                        </button>
                    </div>
                ) : activities.length === 0 ? (
                    <p className="py-8 text-center text-sm text-slate-400">
                        No activity history is available yet.
                    </p>
                ) : (
                    <div className="relative mt-7">
                        <div className="absolute bottom-5 left-[17px] top-5 w-px bg-slate-200" />

                        <div className="space-y-7">
                            {activities.map((activity) => {
                                const ActivityIcon =
                                    ACTIVITY_ICONS[activity.activity_type] || CircleDot;

                                return (
                                    <div
                                        key={activity.id}
                                        className="relative flex min-w-0 gap-4"
                                    >
                                        <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-blue-700 shadow-sm">
                                            <ActivityIcon size={15} />
                                        </div>

                                        <div className="min-w-0 flex-1 pb-1">
                                            <div className="flex flex-wrap items-start justify-between gap-2">
                                                <h4 className="text-sm font-bold text-slate-800">
                                                    {ACTIVITY_LABELS[activity.activity_type] ||
                                                        "Complaint Activity"}
                                                </h4>
                                                <span className="text-[10px] text-slate-400">
                                                    {formatDateTime(activity.created_at)}
                                                </span>
                                            </div>

                                            <p className="mt-2 break-words text-sm leading-6 text-slate-600">
                                                {getActivityText(activity)}
                                            </p>

                                            {activity.actor && (
                                                <p className="mt-2 text-[11px] text-slate-400">
                                                    Updated by: {activity.actor}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    const renderComplaints = () => (
        <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {!selectedComplaint && (
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-base font-bold text-slate-900">
                                My complaints
                            </h3>
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                                {complaints.length} total
                            </span>
                        </div>
                        <p className="mt-1.5 text-xs text-slate-500">
                            Select a complaint to view full details.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => changeTab("submit")}
                        className="hidden h-10 shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700 sm:inline-flex"
                    >
                        <Plus size={15} />
                        New complaint
                    </button>
                </div>
            )}

            {loadingDetail ? (
                <LoadingBlock text="Loading complaint details" />
            ) : detailError ? (
                <div className="px-5 py-12 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                        <AlertCircle size={22} />
                    </div>
                    <p className="mt-4 text-sm text-red-600">{detailError}</p>
                    <button
                        type="button"
                        onClick={() => setDetailError("")}
                        className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-600"
                    >
                        <ArrowLeft size={14} />
                        Back to complaints
                    </button>
                </div>
            ) : selectedComplaint ? (
                renderComplaintDetail()
            ) : loadingComplaints ? (
                <LoadingBlock text="Loading your complaints" />
            ) : complaintError ? (
                <ErrorBlock text={complaintError} onRetry={loadComplaints} />
            ) : complaints.length === 0 ? (
                <EmptyBlock onCreate={() => changeTab("submit")} />
            ) : (
                <ComplaintGrid items={complaints} onOpen={openComplaint} />
            )}
        </section>
    );

    const renderProfile = () => (
        <section className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-[#173b78] to-[#3674d7] px-6 py-8 text-white sm:px-8">
                <div className="flex min-w-0 items-center gap-5">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-white/40 bg-white/20 text-2xl font-bold">
                        {initial}
                    </div>

                    <div className="min-w-0">
                        <h3 className="truncate text-xl font-bold">{username}</h3>
                        <p className="mt-1 text-xs text-blue-100">Customer Account</p>
                    </div>
                </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-6 p-6 sm:grid-cols-2 sm:p-8">
                <InfoItem icon={UserRound} label="Username">
                    {user?.username || "Not available"}
                </InfoItem>

                <InfoItem icon={Mail} label="Email address">
                    <span className="break-all">{user?.email || "Not available"}</span>
                </InfoItem>

                <InfoItem icon={ShieldCheck} label="Account role">
                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                        {user?.role || "CUSTOMER"}
                    </span>
                </InfoItem>
            </div>
        </section>
    );


    return (
        <div className="min-h-screen w-full min-w-0 max-w-full overflow-x-clip bg-[#f5f7fb] text-slate-800">

            <aside className="fixed left-0 top-0 z-30 hidden h-[100dvh] w-[260px] md:block">
                <SidebarBody
                    activeTab={activeTab}
                    onChange={changeTab}
                    username={username}
                    initial={initial}
                    onLogout={handleLogout}
                    loggingOut={loggingOut}
                />
            </aside>


            <div
                className={`fixed inset-x-0 top-0 z-50 h-[100dvh] md:hidden ${mobileMenu ? "" : "pointer-events-none"
                    }`}
                aria-hidden={!mobileMenu}
            >
                <div
                    onClick={() => setMobileMenu(false)}
                    className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity ${mobileMenu ? "opacity-100" : "opacity-0"
                        }`}
                />

                <aside
                    role="dialog"
                    aria-modal="true"
                    aria-label="Navigation menu"
                    className={`absolute inset-y-0 left-0 h-full w-[min(82vw,290px)] shadow-2xl transition-transform duration-300 ${mobileMenu ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <SidebarBody
                        mobile
                        activeTab={activeTab}
                        onChange={changeTab}
                        username={username}
                        initial={initial}
                        onLogout={handleLogout}
                        loggingOut={loggingOut}
                        onClose={() => setMobileMenu(false)}
                    />
                </aside>
            </div>


            <div className="min-h-screen w-full min-w-0 md:ml-[260px] md:w-[calc(100%-260px)]">
                <header className="sticky top-0 z-20 flex h-[68px] w-full min-w-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setMobileMenu(true)}
                            aria-label="Open navigation menu"
                            aria-expanded={mobileMenu}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 md:hidden"
                        >
                            <Menu size={20} />
                        </button>

                        <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-xs text-slate-400">
                                <span className="hidden sm:inline">Customer Portal</span>
                                <ChevronRight size={13} className="hidden sm:block" />
                                <h2 className="truncate text-sm font-bold text-slate-900">
                                    {activeItem?.label}
                                </h2>
                            </div>
                            <p className="mt-0.5 hidden truncate text-[11px] text-slate-400 sm:block">
                                {activeItem?.subtitle}
                            </p>
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                        <div className="hidden text-right sm:block">
                            <p className="text-xs font-semibold text-slate-800">
                                {username}
                            </p>
                            <p className="mt-0.5 text-[10px] text-slate-400">Customer</p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-100 bg-blue-50 text-sm font-bold text-blue-700">
                            {initial}
                        </div>
                    </div>
                </header>

                <main className="mx-auto w-full min-w-0 max-w-[1500px] space-y-5 p-4 sm:p-6 lg:p-8">
                    {activeTab === "overview" && renderOverview()}
                    {activeTab === "submit" && renderSubmit()}
                    {activeTab === "complaints" && renderComplaints()}
                    {activeTab === "profile" && renderProfile()}

                    <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-4 text-[10px] text-slate-400 sm:flex-row sm:items-center">
                        <p>CarePoint Customer Portal · Customer Complaint Tracking System</p>
                        <p className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Customer workspace
                        </p>
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default CustomerDashboard;