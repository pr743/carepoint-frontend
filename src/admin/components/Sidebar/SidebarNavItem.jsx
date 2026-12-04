import { ChevronRight } from "lucide-react";

const SidebarNavItem = ({
    item,
    active,
    badge,
    onNavigate,
}) => {
    const Icon = item.icon;

    return (
        <button
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? "page" : undefined}
            className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[12px] font-semibold transition-all ${active
                    ? "bg-cyan-400 text-[#102039] shadow-lg shadow-cyan-950/30"
                    : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                }`}
        >
            {Icon && (
                <Icon size={18} className="shrink-0" />
            )}

            <span className="flex-1 truncate">
                {item.label}
            </span>

            {badge !== undefined &&
                badge !== null &&
                badge > 0 && (
                    <span
                        className={`rounded-md px-2 py-0.5 text-[9px] font-bold ${active
                                ? "bg-[#102039]/10 text-[#102039]"
                                : "bg-white/10 text-slate-300"
                            }`}
                    >
                        {badge}
                    </span>
                )}

            {active && (
                <ChevronRight size={14} />
            )}
        </button>
    );
};

export default SidebarNavItem;
