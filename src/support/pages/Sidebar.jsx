import { useEffect } from "react";
import {
    LayoutDashboard,
    ClipboardList,
    Bell,
    UserCircle,
    LogOut,
    X,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

// eslint-disable-next-line react-refresh/only-export-components
export const NAV_ITEMS = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "complaints", label: "My Complaints", icon: ClipboardList },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "profile", label: "My Profile", icon: UserCircle },
];

const SidebarContent = ({
    activeSection,
    onNavigate,
    badges = {},
    collapsed,
    onLogout,
    onClose,
    mobile = false,
}) => {
    const compact = collapsed && !mobile;

    return (
        <div className="flex h-full w-full flex-col overflow-hidden border-r border-white/[0.06] bg-[#0f1a2c] text-slate-400">


            <div className={`flex h-[72px] shrink-0 items-center ${compact ? "justify-center" : "gap-3 px-5"}`}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                    C
                </div>

                {!compact && (
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] font-bold leading-tight text-white">
                            ComplaintCare
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-slate-400">
                            Support Staff Portal
                        </p>
                    </div>
                )}

                {mobile && (
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close navigation"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                    >
                        <X size={19} />
                    </button>
                )}
            </div>

            <div className="mx-4 h-px shrink-0 bg-white/[0.06]" />


            <nav className="min-h-0 flex-1 overflow-y-auto px-3 pt-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {!compact && (
                    <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                        Workspace
                    </p>
                )}

                <div className="space-y-1.5">
                    {NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const active = activeSection === item.id;
                        const badge = badges[item.id];

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                    onNavigate(item.id);
                                    if (mobile) onClose();
                                }}
                                aria-current={active ? "page" : undefined}
                                title={compact ? item.label : undefined}
                                className={`relative flex h-12 w-full shrink-0 items-center rounded-xl text-sm transition-colors ${compact ? "justify-center" : "gap-4 px-4"
                                    } ${active
                                        ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-900/40"
                                        : "font-medium text-slate-400 hover:bg-white/[0.05] hover:text-white"
                                    }`}
                            >
                                <Icon size={19} className="shrink-0" />

                                {!compact && (
                                    <span className="flex-1 text-left">{item.label}</span>
                                )}

                                {!compact && badge > 0 && (
                                    <span className="rounded-md bg-rose-500/20 px-2 py-0.5 text-[11px] font-bold text-rose-300">
                                        {badge}
                                    </span>
                                )}

                                {compact && badge > 0 && (
                                    <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-400 ring-2 ring-[#0f1a2c]" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </nav>


            {!compact && (
                <div className="mx-4 mb-4 hidden shrink-0 rounded-xl border border-white/[0.08] bg-white/[0.04] p-4 [@media(min-height:720px)]:block">
                    <p className="text-xs font-semibold text-white">Need help?</p>
                    <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                        Review your assigned cases and keep customers updated on their progress.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            onNavigate("complaints");
                            if (mobile) onClose();
                        }}
                        className="mt-3 text-[11px] font-semibold text-blue-400 transition hover:text-blue-300"
                    >
                        View my complaints →
                    </button>
                </div>
            )}


            <div className="shrink-0 border-t border-white/[0.06] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <div
                    className={`flex items-center rounded-xl border border-white/[0.08] bg-white/[0.04] ${compact ? "flex-col gap-2 p-2" : "gap-2.5 p-2.5"
                        }`}
                >
                    <button
                        type="button"
                        onClick={() => {
                            onNavigate("profile");
                            if (mobile) onClose();
                        }}
                        title={compact ? "Support Staff" : "Open profile"}
                        className="flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                            S
                        </div>

                        {!compact && (
                            <div className="min-w-0">
                                <p className="truncate text-[13px] font-semibold text-white">
                                    Support Staff
                                </p>
                                <p className="truncate text-[11px] text-slate-400">
                                    Support Account
                                </p>
                            </div>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            if (mobile) onClose();
                            onLogout();
                        }}
                        aria-label="Logout"
                        title="Logout"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white shadow-sm transition hover:bg-red-500 active:scale-95"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const Sidebar = ({
    activeSection,
    onNavigate,
    badges = {},
    collapsed,
    onToggleCollapse,
    mobileOpen,
    onCloseMobile,
    onLogout,
}) => {
    useEffect(() => {
        if (!mobileOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onCloseMobile();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [mobileOpen, onCloseMobile]);

    return (
        <>

            <aside
                className={`fixed left-0 top-0 z-30 hidden h-[100dvh] transition-[width] duration-300 md:block ${collapsed ? "w-[76px]" : "w-[250px]"
                    }`}
            >
                <SidebarContent
                    activeSection={activeSection}
                    onNavigate={onNavigate}
                    badges={badges}
                    collapsed={collapsed}
                    onLogout={onLogout}
                />


                <button
                    type="button"
                    onClick={onToggleCollapse}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    className="absolute -right-3 top-[60px] flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-blue-200 hover:text-blue-600"
                >
                    {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                </button>
            </aside>


            <div
                className={`fixed inset-x-0 top-0 z-50 h-[100dvh] md:hidden ${mobileOpen ? "" : "pointer-events-none"
                    }`}
                aria-hidden={!mobileOpen}
            >
                <div
                    onClick={onCloseMobile}
                    className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"
                        }`}
                />

                <aside
                    role="dialog"
                    aria-modal="true"
                    aria-label="Navigation menu"
                    className={`absolute inset-y-0 left-0 h-full w-[270px] max-w-[85%] shadow-2xl transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >
                    <SidebarContent
                        mobile
                        activeSection={activeSection}
                        onNavigate={onNavigate}
                        badges={badges}
                        collapsed={false}
                        onLogout={onLogout}
                        onClose={onCloseMobile}
                    />
                </aside>
            </div>
        </>
    );
};

export default Sidebar;