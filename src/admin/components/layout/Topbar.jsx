
import {
    Bell,
    ChevronRight,
    Menu,
    Search,
} from "lucide-react";

import { SECTIONS } from "../../constants/navigation";
import { getInitials } from "../../utils/formatters";

const Topbar = ({
    title,
    user,
    onOpenMobile,
    onNavigate,
}) => (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-xl sm:px-7 md:px-9">

        <div className="flex min-w-0 items-center gap-3">

            <button
                type="button"
                onClick={onOpenMobile}
                aria-label="Open navigation"
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 md:hidden"
            >
                <Menu size={19} />
            </button>

            <div className="min-w-0">
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span>ComplaintCare</span>
                    <ChevronRight size={12} />
                    <span className="truncate text-slate-600">
                        Admin
                    </span>
                </div>

                <p className="mt-1 truncate text-sm font-extrabold text-slate-900">
                    {title}
                </p>
            </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">

            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 xl:flex">
                <Search size={15} className="text-slate-400" />

                <span className="text-[11px] text-slate-400">
                    Search anything...
                </span>

                <kbd className="ml-4 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">
                    Ctrl K
                </kbd>
            </div>

            <button
                type="button"
                onClick={() =>
                    onNavigate(SECTIONS.NOTIFICATIONS)
                }
                className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50"
                aria-label="Open notifications"
            >
                <Bell size={18} />

                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-xs font-extrabold text-indigo-700">
                    {getInitials(user?.name)}
                </div>

                <div className="hidden sm:block">
                    <p className="text-xs font-bold text-slate-800">
                        {user?.name}
                    </p>

                    <p className="mt-0.5 text-[9px] text-slate-400">
                        {user?.role}
                    </p>
                </div>
            </div>
        </div>
    </header>
);

export default Topbar;
