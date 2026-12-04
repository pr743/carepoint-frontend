import { PRIORITY, STATUS } from "./complaint";

export const METRIC_TONES = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    amber: "bg-amber-50 text-amber-600 ring-amber-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
    emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
};

export const FALLBACK_PRIORITY_BADGE = "bg-slate-100 text-slate-600";

export const PRIORITY_BADGE = {
    [PRIORITY.CRITICAL]: "bg-rose-50 text-rose-700",
    [PRIORITY.HIGH]: "bg-orange-50 text-orange-700",
    [PRIORITY.MEDIUM]: "bg-amber-50 text-amber-700",
    [PRIORITY.LOW]: "bg-slate-100 text-slate-600",
};

export const FALLBACK_STATUS_TEXT = "text-blue-700";
export const FALLBACK_STATUS_DOT = "bg-blue-500";

export const STATUS_TEXT = {
    [STATUS.OPEN]: "text-amber-700",
    [STATUS.IN_PROGRESS]: "text-blue-700",
    [STATUS.RESOLVED]: "text-emerald-700",
    [STATUS.CLOSED]: "text-emerald-700",
};

export const STATUS_DOT = {
    [STATUS.OPEN]: "bg-amber-500",
    [STATUS.IN_PROGRESS]: "bg-blue-500",
    [STATUS.RESOLVED]: "bg-emerald-500",
    [STATUS.CLOSED]: "bg-emerald-500",
};