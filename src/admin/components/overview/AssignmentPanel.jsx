import { shortId } from "../../utils/formatters";

const AssignmentPanel = ({ assignments, totalComplaints, unassigned }) => (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <div>
            <h3 className="text-sm font-bold text-slate-900">Assignment overview</h3>
            <p className="mt-1 text-[11px] text-slate-400">
                Complaints grouped by assigned account
            </p>
        </div>

        <div className="mt-6 space-y-5">
            {assignments.map(({ id, count }) => (
                <div key={id}>
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">
                            User {shortId(id)}
                        </span>
                        <span className="text-xs font-bold text-slate-800">
                            {count} {count === 1 ? "complaint" : "complaints"}
                        </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                            className="h-full rounded-full bg-cyan-500"
                            style={{ width: `${(count / Math.max(totalComplaints, 1)) * 100}%` }}
                        />
                    </div>
                </div>
            ))}

            {assignments.length === 0 && (
                <p className="text-xs text-slate-400">
                    No complaints have been assigned yet.
                </p>
            )}
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
            <p className="text-[10px] text-slate-400">
                {unassigned} unassigned complaints
            </p>
        </div>
    </div>
);

export default AssignmentPanel;