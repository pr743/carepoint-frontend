
import {
    ACTIVITY_STYLES,
    DEFAULT_ACTIVITY_STYLE,
} from "../../constants/activity";

import {
    formatLabel,
    timeAgo,
} from "../../utils/formatters";

const ActivityPanel = ({ activities = [] }) => {
    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">

            <div>
                <h3 className="text-sm font-bold text-slate-900">
                    Recent activity
                </h3>

                <p className="mt-1 text-[11px] text-slate-400">
                    Latest recorded workspace events
                </p>
            </div>

            <div className="mt-6 space-y-5">

                {activities.map((activity) => {
                    const {
                        icon: Icon,
                        tone,
                    } =
                        ACTIVITY_STYLES[activity.activity_type] ||
                        DEFAULT_ACTIVITY_STYLE;

                    return (
                        <div
                            key={activity.id}
                            className="flex gap-3"
                        >
                            <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}
                            >
                                {Icon && <Icon size={16} />}
                            </div>

                            <div className="min-w-0 flex-1 border-b border-slate-100 pb-4 last:border-0 last:pb-0">

                                <p className="text-xs font-bold text-slate-800">
                                    {formatLabel(activity.activity_type)}
                                </p>

                                <p className="mt-1 text-[10px] leading-5 text-slate-500">
                                    {activity.description}
                                </p>

                                <p className="mt-1.5 text-[9px] font-medium text-slate-400">
                                    {activity.actor || "System"} ·{" "}
                                    {timeAgo(activity.created_at)}
                                </p>

                            </div>
                        </div>
                    );
                })}

                {activities.length === 0 && (
                    <p className="text-xs text-slate-400">
                        No activity records found.
                    </p>
                )}

            </div>
        </div>
    );
};

export default ActivityPanel;
