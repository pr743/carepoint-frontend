/* eslint-disable no-unused-vars */
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AlertCircle,
    ArrowRight,
    CheckCircle2,
    ChevronRight,
    Crown,
    Eye,
    EyeOff,
    LayoutDashboard,
    Loader2,
    Lock,
    LogOut,
    Mail,
    Menu,
    Phone,
    Plus,
    RefreshCw,
    Search,
    ShieldCheck,
    UserPlus,
    UserRound,
    Users,
    X,
} from "lucide-react";

import ownerService from "../../services/ownerService";
import useAuth from "../../hooks/useAuth";

const NAV_ITEMS = [
    {
        id: "dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        subtitle: "Overview of administrator accounts and system access.",
    },
    {
        id: "create",
        label: "Create Admin",
        icon: UserPlus,
        subtitle: "Register a new administrator account.",
    },
    {
        id: "admins",
        label: "Admin Accounts",
        icon: Users,
        subtitle: "View and search registered administrators.",
    },
];

const EMPTY_FORM = { username: "", email: "", password: "", phone: "" };

const getInitial = (name = "") => name.trim().charAt(0).toUpperCase() || "A";



const SidebarBody = ({
    activePage,
    onNavigate,
    onLogout,
    loggingOut,
    mobile = false,
    onClose,
}) => (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#101a2d] text-white">

        <div className="flex h-[72px] shrink-0 items-center gap-3 border-b border-white/10 px-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-900/40">
                <ShieldCheck size={21} />
            </div>

            <div className="min-w-0 flex-1">
                <h1 className="text-[17px] font-bold tracking-wide">CarePoint</h1>
                <p className="text-[11px] text-slate-400">Owner Control Panel</p>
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
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = activePage === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => onNavigate(item.id)}
                            aria-current={active ? "page" : undefined}
                            className={`flex h-12 w-full items-center gap-4 rounded-xl px-4 text-left text-sm transition ${active
                                ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-950/40"
                                : "font-medium text-slate-400 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            <Icon size={19} className="shrink-0" />
                            {item.label}
                        </button>
                    );
                })}
            </nav>
        </div>


        <div className="mx-4 mb-4 hidden shrink-0 rounded-xl border border-white/10 bg-white/5 p-4 [@media(min-height:740px)]:block">
            <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <p className="text-xs font-semibold text-white">Owner access active</p>
            </div>
            <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                You have full control over administrator accounts.
            </p>
        </div>


        <div className="shrink-0 border-t border-white/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-500 font-bold">
                    O
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">Owner</p>
                    <p className="truncate text-[11px] text-slate-400">
                        System Administrator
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




const StatCard = ({ label, value, note, icon: Icon, tone }) => {
    const tones = {
        blue: "bg-blue-50 text-blue-600",
        emerald: "bg-emerald-50 text-emerald-600",
        violet: "bg-violet-50 text-violet-600",
        amber: "bg-amber-50 text-amber-600",
    };

    return (
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">{label}</p>
                    <p className="mt-3 truncate text-[28px] font-bold leading-none tracking-tight text-slate-900">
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

const Alert = ({ type, children, onClose }) => {
    const isSuccess = type === "success";
    const Icon = isSuccess ? CheckCircle2 : AlertCircle;

    return (
        <div
            role={isSuccess ? "status" : "alert"}
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${isSuccess
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
                }`}
        >
            <Icon size={18} className="mt-0.5 shrink-0" />
            <p className="min-w-0 flex-1 break-words">{children}</p>
            <button
                type="button"
                onClick={onClose}
                aria-label="Dismiss message"
                className="shrink-0 rounded-md p-0.5 opacity-60 transition hover:opacity-100"
            >
                <X size={16} />
            </button>
        </div>
    );
};

const Field = ({ label, icon: Icon, right, ...inputProps }) => (
    <div className="min-w-0">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
            {label}
        </label>

        <div className="relative">
            <Icon
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
                {...inputProps}
                className="h-12 w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />

            {right && (
                <div className="absolute right-2 top-1/2 -translate-y-1/2">{right}</div>
            )}
        </div>
    </div>
);

const AdminCard = ({ admin }) => (
    <div className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
        <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-base font-bold text-blue-700">
                {getInitial(admin.username)}
            </div>

            <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-900">
                    {admin.username}
                </p>
                <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                    <ShieldCheck size={11} />
                    {admin.role || "ADMIN"}
                </span>
            </div>
        </div>

        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
            <div className="flex min-w-0 items-center gap-3">
                <Mail size={15} className="shrink-0 text-slate-400" />
                <p className="min-w-0 break-all text-xs text-slate-600">
                    {admin.email || "—"}
                </p>
            </div>

            <div className="flex min-w-0 items-center gap-3">
                <Phone size={15} className="shrink-0 text-slate-400" />
                <p className="min-w-0 truncate text-xs text-slate-600">
                    {admin.phone || "No phone number"}
                </p>
            </div>
        </div>
    </div>
);

const EmptyState = ({ title, text, action }) => (
    <div className="px-5 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Users size={26} />
        </div>
        <h4 className="mt-4 text-sm font-bold text-slate-800">{title}</h4>
        <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-slate-500">
            {text}
        </p>
        {action}
    </div>
);

const LoadingState = () => (
    <div className="px-5 py-14 text-center">
        <Loader2 size={26} className="mx-auto animate-spin text-blue-600" />
        <p className="mt-4 text-sm font-semibold text-slate-800">
            Loading administrator accounts
        </p>
        <p className="mt-1 text-xs text-slate-500">Please wait a moment.</p>
    </div>
);



const OwnerDashboard = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [activePage, setActivePage] = useState("dashboard");
    const [formData, setFormData] = useState(EMPTY_FORM);

    const loadAdmins = useCallback(async ({ silent = false } = {}) => {
        try {
            if (silent) setRefreshing(true);
            setError("");

            const data = await ownerService.getAdmins();
            setAdmins(data);
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Unable to load administrator accounts."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadAdmins();
    }, [loadAdmins]);


    useEffect(() => {
        if (!sidebarOpen) return undefined;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKeyDown = (event) => {
            if (event.key === "Escape") setSidebarOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [sidebarOpen]);

    const handleLogout = async () => {
        try {
            setLoggingOut(true);
            await logout();
            navigate("/login", { replace: true });
        } catch {
            setError("Unable to log out. Please try again.");
            setLoggingOut(false);
        }
    };

    const goTo = (page) => {
        setActivePage(page);
        setSidebarOpen(false);
        setError("");
        setSuccess("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleChange = (event) => {
        setFormData((previous) => ({
            ...previous,
            [event.target.name]: event.target.value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");
        setSubmitting(true);

        try {
            const response = await ownerService.createAdmin(formData);

            setSuccess(
                response?.message || "Administrator created successfully."
            );
            setFormData(EMPTY_FORM);
            setShowPassword(false);

            await loadAdmins();
        } catch (err) {
            const data = err.response?.data;

            if (data && typeof data === "object") {
                const messages = Object.entries(data)
                    .map(
                        ([field, value]) =>
                            `${field}: ${Array.isArray(value) ? value.join(", ") : value}`
                    )
                    .join(" ");

                setError(messages || "Unable to create administrator.");
            } else {
                setError("Unable to create administrator.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const stats = useMemo(
        () => ({
            total: admins.length,
            withPhone: admins.filter((admin) => admin.phone).length,
        }),
        [admins]
    );

    const filteredAdmins = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();
        if (!term) return admins;

        return admins.filter(
            (admin) =>
                admin.username?.toLowerCase().includes(term) ||
                admin.email?.toLowerCase().includes(term) ||
                admin.phone?.toLowerCase().includes(term)
        );
    }, [admins, searchTerm]);

    const activeItem = NAV_ITEMS.find((item) => item.id === activePage);



    const renderDashboard = () => (
        <div className="space-y-6">
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="min-w-0">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                            Owner workspace
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Welcome back, Owner
                    </h1>
                    <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-500">
                        Monitor administrator accounts and manage system access from one place.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => goTo("create")}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 sm:w-auto"
                >
                    <Plus size={17} />
                    New administrator
                </button>
            </section>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label="Total administrators"
                    value={loading ? "—" : stats.total}
                    note="Registered admin accounts"
                    icon={Users}
                    tone="blue"
                />
                <StatCard
                    label="With phone number"
                    value={loading ? "—" : stats.withPhone}
                    note="Administrators reachable by phone"
                    icon={Phone}
                    tone="amber"
                />
                <StatCard
                    label="Account management"
                    value="Active"
                    note="Owner management access"
                    icon={CheckCircle2}
                    tone="emerald"
                />
                <StatCard
                    label="System role"
                    value="OWNER"
                    note="Highest application role"
                    icon={Crown}
                    tone="violet"
                />
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
                    <div className="min-w-0">
                        <h3 className="text-base font-bold text-slate-900">
                            Recent administrators
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                            The latest accounts registered in the system.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => goTo("admins")}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                        View all
                        <ArrowRight size={15} />
                    </button>
                </div>

                {loading ? (
                    <LoadingState />
                ) : admins.length === 0 ? (
                    <EmptyState
                        title="No administrators yet"
                        text="Create your first administrator to start delegating system management."
                        action={
                            <button
                                type="button"
                                onClick={() => goTo("create")}
                                className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700"
                            >
                                <UserPlus size={15} />
                                Create administrator
                            </button>
                        }
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3">
                        {admins.slice(0, 3).map((admin) => (
                            <AdminCard key={admin.id} admin={admin} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );

    const renderCreate = () => (
        <section className="max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <UserPlus size={21} />
                </div>

                <div className="min-w-0">
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                        Create administrator
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                        The new administrator can sign in with these credentials.
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:gap-6 sm:p-8"
            >
                <Field
                    label="Username"
                    icon={UserRound}
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                    placeholder="Enter username"
                />

                <Field
                    label="Email address"
                    icon={Mail}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                    placeholder="name@company.com"
                />

                <Field
                    label="Password"
                    icon={Lock}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                    autoComplete="new-password"
                    placeholder="Minimum 8 characters"
                    right={
                        <button
                            type="button"
                            onClick={() => setShowPassword((value) => !value)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                    }
                />

                <Field
                    label="Phone number"
                    icon={Phone}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Optional"
                />

                <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:col-span-2 sm:flex-row sm:items-center sm:pt-6">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        {submitting ? (
                            <>
                                <Loader2 size={17} className="animate-spin" />
                                Creating account...
                            </>
                        ) : (
                            <>
                                <UserPlus size={17} />
                                Create administrator
                            </>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setFormData(EMPTY_FORM);
                            setShowPassword(false);
                            setError("");
                            setSuccess("");
                        }}
                        className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto"
                    >
                        Clear form
                    </button>
                </div>
            </form>
        </section>
    );

    const renderAdmins = () => (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base font-bold text-slate-900">
                            Administrator accounts
                        </h3>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                            {admins.length} total
                        </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500">
                        Search and review every registered administrator.
                    </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                    <div className="relative w-full min-w-0 lg:w-72">
                        <Search
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Search name, email, phone..."
                            className="h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => loadAdmins({ silent: true })}
                        disabled={loading || refreshing}
                        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={15}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>
            </div>

            {loading ? (
                <LoadingState />
            ) : filteredAdmins.length === 0 ? (
                <EmptyState
                    title={searchTerm ? "No matching administrators" : "No administrators found"}
                    text={
                        searchTerm
                            ? "Try a different name, email or phone number."
                            : "Create your first administrator to get started."
                    }
                    action={
                        searchTerm ? (
                            <button
                                type="button"
                                onClick={() => setSearchTerm("")}
                                className="mt-4 text-xs font-semibold text-blue-700 hover:text-blue-900"
                            >
                                Clear search
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => goTo("create")}
                                className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700"
                            >
                                <UserPlus size={15} />
                                Create administrator
                            </button>
                        )
                    }
                />
            ) : (
                <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3">
                    {filteredAdmins.map((admin) => (
                        <AdminCard key={admin.id} admin={admin} />
                    ))}
                </div>
            )}

            <div className="flex flex-col gap-1 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <p className="text-[11px] text-slate-500">
                    Showing{" "}
                    <span className="font-bold text-slate-700">
                        {filteredAdmins.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-bold text-slate-700">{admins.length}</span>{" "}
                    administrators
                </p>
                <p className="text-[10px] text-slate-400">CarePoint Administration</p>
            </div>
        </section>
    );



    return (
        <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f5f7fb]">

            <aside className="fixed left-0 top-0 z-30 hidden h-[100dvh] w-[260px] md:block">
                <SidebarBody
                    activePage={activePage}
                    onNavigate={goTo}
                    onLogout={handleLogout}
                    loggingOut={loggingOut}
                />
            </aside>


            <div
                className={`fixed inset-x-0 top-0 z-50 h-[100dvh] md:hidden ${sidebarOpen ? "" : "pointer-events-none"
                    }`}
                aria-hidden={!sidebarOpen}
            >
                <div
                    onClick={() => setSidebarOpen(false)}
                    className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity ${sidebarOpen ? "opacity-100" : "opacity-0"
                        }`}
                />

                <aside
                    role="dialog"
                    aria-modal="true"
                    aria-label="Navigation menu"
                    className={`absolute inset-y-0 left-0 h-full w-[min(82vw,290px)] shadow-2xl transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <SidebarBody
                        mobile
                        activePage={activePage}
                        onNavigate={goTo}
                        onLogout={handleLogout}
                        loggingOut={loggingOut}
                        onClose={() => setSidebarOpen(false)}
                    />
                </aside>
            </div>


            <div className="min-h-screen w-full min-w-0 md:ml-[260px] md:w-[calc(100%-260px)]">
                <header className="sticky top-0 z-20 flex h-[68px] w-full min-w-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Open navigation menu"
                            aria-expanded={sidebarOpen}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 md:hidden"
                        >
                            <Menu size={20} />
                        </button>

                        <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-xs text-slate-400">
                                <span className="hidden sm:inline">CarePoint</span>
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
                                Owner Account
                            </p>
                            <p className="mt-0.5 text-[10px] text-slate-400">
                                Full system access
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-100 bg-blue-50 text-sm font-bold text-blue-700">
                            O
                        </div>
                    </div>
                </header>

                <main className="mx-auto w-full min-w-0 max-w-[1500px] space-y-5 p-4 sm:p-6 lg:p-8">
                    {error && (
                        <Alert type="error" onClose={() => setError("")}>
                            {error}
                        </Alert>
                    )}

                    {success && (
                        <Alert type="success" onClose={() => setSuccess("")}>
                            {success}
                        </Alert>
                    )}

                    {activePage === "dashboard" && renderDashboard()}
                    {activePage === "create" && renderCreate()}
                    {activePage === "admins" && renderAdmins()}

                    <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-4 text-[10px] text-slate-400 sm:flex-row sm:items-center">
                        <p>© {new Date().getFullYear()} CarePoint Customer Complaint Tracking System</p>
                        <p className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Owner control panel
                        </p>
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default OwnerDashboard;