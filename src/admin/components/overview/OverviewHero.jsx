import {
    ArrowUpRight,
    ChartNoAxesCombined,
    ClipboardList,
    Headset,
    ShieldCheck,
    UserRoundCog,
} from "lucide-react";

import { SECTIONS } from "../../constants/navigation";

// eslint-disable-next-line no-unused-vars
const HeroStat = ({ label, value, note, icon: Icon }) => (
    <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-sm">
        <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-slate-400">{label}</span>
            <Icon size={18} className="text-cyan-300" />
        </div>
        <p className="mt-2 text-3xl font-extrabold">{value}</p>
        <p className="mt-1 text-[9px] font-semibold text-slate-300">{note}</p>
    </div>
);

const OverviewHero = ({ resolutionRate, assignedAccounts, onNavigate }) => (
    <section className="relative overflow-hidden rounded-3xl bg-[#142640] px-7 py-8 text-white shadow-xl shadow-slate-900/10 lg:px-10 lg:py-10">
        <div className="pointer-events-none absolute -right-20 -top-36 h-[440px] w-[440px] rounded-full border-[65px] border-white/[0.035]" />
        <div className="pointer-events-none absolute -bottom-52 right-[28%] h-80 w-80 rounded-full border-[45px] border-cyan-300/[0.05]" />
        <div className="pointer-events-none absolute right-[18%] top-0 h-full w-px bg-white/[0.05]" />

        <div className="relative z-10 flex flex-col justify-between gap-8 xl:flex-row xl:items-center">
            <div className="max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-cyan-200">
                    <ShieldCheck size={13} /> Administrator control centre
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Dashboard overview.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                    Monitor customer complaints, coordinate assignments and track
                    service operations using live database records.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={() => onNavigate(SECTIONS.COMPLAINTS)}
                        className="flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3.5 text-xs font-extrabold text-slate-950 shadow-lg shadow-cyan-950/20 transition hover:bg-cyan-300"
                    >
                        <ClipboardList size={16} /> View all complaints
                        <ArrowUpRight size={14} />
                    </button>
                    <button
                        type="button"
                        onClick={() => onNavigate(SECTIONS.ASSIGNMENT)}
                        className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-white/[0.13]"
                    >
                        <UserRoundCog size={16} /> Assign complaints
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 xl:w-[310px] xl:grid-cols-1">
                <HeroStat
                    label="Resolution rate"
                    value={`${resolutionRate}%`}
                    note="Based on current complaint records"
                    icon={ChartNoAxesCombined}
                />
                <HeroStat
                    label="Assigned accounts"
                    value={assignedAccounts}
                    note="Accounts with assigned complaints"
                    icon={Headset}
                />
            </div>
        </div>
    </section>
);

export default OverviewHero;