/* eslint-disable no-unused-vars */
import { Activity, CheckCircle2, ClipboardList, Clock3 } from "lucide-react";

import { METRIC_TONES } from "../../constants/styles";

const buildMetrics = (counts) => [
    { label: "Total complaints", value: counts.total, note: "All recorded complaints", icon: ClipboardList, tone: "blue" },
    { label: "Awaiting response", value: counts.open, note: "Currently open", icon: Clock3, tone: "amber" },
    { label: "In progress", value: counts.inProgress, note: "Being handled", icon: Activity, tone: "violet" },
    { label: "Resolved cases", value: counts.resolved, note: "Resolved or closed", icon: CheckCircle2, tone: "emerald" },
];

const MetricCard = ({ label, value, note, icon: Icon, tone }) => (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-[11px] font-semibold text-slate-500">{label}</p>
                <p className="mt-3 text-[32px] font-extrabold tracking-tight text-slate-900">
                    {value}
                </p>
            </div>
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${METRIC_TONES[tone]}`}>
                <Icon size={20} />
            </div>
        </div>
        <div className="mt-4 border-t border-slate-100 pt-3">
            <span className="text-[10px] text-slate-400">{note}</span>
        </div>
    </div>
);

const MetricsSection = ({ counts }) => (
    <section>
        <div className="mb-4">
            <h3 className="text-sm font-extrabold text-slate-900">Operational overview</h3>
            <p className="mt-1 text-[11px] text-slate-400">
                Live complaint counts from your database
            </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {buildMetrics(counts).map((metric) => (
                <MetricCard key={metric.label} {...metric} />
            ))}
        </div>
    </section>
);

export default MetricsSection;