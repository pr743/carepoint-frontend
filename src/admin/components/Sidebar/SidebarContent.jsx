
import {
    LogOut,
    ShieldCheck,
    X,
} from "lucide-react";

import { NAV_TREE } from "../../constants/navigation";
import { getInitials } from "../../utils/formatters";
import SidebarNavItem from "./SidebarNavItem";

const SidebarContent = ({
    user,
    activeSection,
    badges = {},
    onNavigate,
    onLogout,
    onClose,
}) => (
    <div className="flex h-full flex-col bg-[#111d32] text-slate-300">

        <div className="flex h-[78px] shrink-0 items-center gap-3 border-b border-white/[0.07] px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-[#102039] shadow-lg shadow-cyan-500/20">
                <ShieldCheck size={23} strokeWidth={2.5} />
            </div>

            <div className="min-w-0">
                <p className="text-[16px] font-extrabold tracking-tight text-white">
                    ComplaintCare
                </p>

                <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Admin workspace
                </p>
            </div>

            <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="ml-auto rounded-lg p-2 text-slate-400 hover:bg-white/10 md:hidden"
            >
                <X size={19} />
            </button>
        </div>

        <div className="mx-4 mt-5 rounded-xl border border-white/[0.08] bg-white/[0.04] p-3">
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-sm font-bold text-cyan-300">
                    {getInitials(user?.name)}
                </div>

                <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-white">
                        {user?.name || "Administrator"}
                    </p>

                    <p className="mt-1 truncate text-[10px] text-slate-500">
                        {user?.access || "System administrator"}
                    </p>
                </div>

                <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
            </div>
        </div>

        <nav
            aria-label="Main navigation"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
            {NAV_TREE.map((group) => (
                <div key={group.id} className="mb-6">
                    <p className="mb-3 px-3 text-[9px] font-extrabold uppercase tracking-[0.2em] text-slate-600">
                        {group.label}
                    </p>

                    <div className="space-y-1">
                        {group.items.map((item) => (
                            <SidebarNavItem
                                key={item.id}
                                item={item}
                                active={activeSection === item.id}
                                badge={badges[item.id]}
                                onNavigate={onNavigate}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </nav>

        <div className="shrink-0 border-t border-white/[0.07] p-3">
            <button
                type="button"
                onClick={onLogout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
                <LogOut size={18} />
                Sign out
            </button>
        </div>
    </div>
);

export default SidebarContent;
