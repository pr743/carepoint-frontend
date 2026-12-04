import { Activity, CheckCircle2, Plus, UserCheck } from "lucide-react";

import { ACTIVITY_TYPE } from "./complaint";

export const ACTIVITY_STYLES = {
    [ACTIVITY_TYPE.STATUS_CHANGED]: {
        icon: CheckCircle2,
        tone: "text-emerald-600 bg-emerald-50",
    },
    [ACTIVITY_TYPE.ASSIGNED]: {
        icon: UserCheck,
        tone: "text-violet-600 bg-violet-50",
    },
    [ACTIVITY_TYPE.CREATED]: {
        icon: Plus,
        tone: "text-blue-600 bg-blue-50",
    },
};

export const DEFAULT_ACTIVITY_STYLE = {
    icon: Activity,
    tone: "text-amber-600 bg-amber-50",
};