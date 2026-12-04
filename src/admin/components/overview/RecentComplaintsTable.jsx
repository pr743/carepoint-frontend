
import { ArrowUpRight } from "lucide-react";

import {
    FALLBACK_PRIORITY_BADGE,
    FALLBACK_STATUS_DOT,
    FALLBACK_STATUS_TEXT,
    PRIORITY_BADGE,
    STATUS_DOT,
    STATUS_TEXT,
} from "../../constants/styles";

import { getRefId } from "../../utils/complaintStats";

import {
    formatPriority,
    formatStatus,
    shortId,
    timeAgo,
} from "../../utils/formatters";

const COLUMNS = [
    "Complaint",
    "Customer",
    "Priority",
    "Assigned to",
    "Status",
    "Updated",
];

const RecentComplaintsTable = ({
    rows,
    totalCount,
    customerById,
    onViewAll,
}) => {
    const renderComplaint = (item) => {
        const customerId = getRefId(item.customer);
        const customer = customerById.get(String(customerId));
        const assignedId = getRefId(item.assigned_to);

        return {
            customerId,
            customer,
            assignedId,
        };
    };

    return (
        <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">


            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-5 sm:px-6">
                <div>
                    <h3 className="text-sm font-bold text-slate-900">
                        Recent complaints
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-400">
                        Latest complaints from the database
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onViewAll}
                    className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-cyan-700 hover:text-cyan-900"
                >
                    View all complaints
                    <ArrowUpRight size={14} />
                </button>
            </div>


            <div className="space-y-3 p-3 lg:hidden">
                {rows.map((item) => {
                    const {
                        customerId,
                        customer,
                        assignedId,
                    } = renderComplaint(item);

                    return (
                        <div
                            key={item.id}
                            className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                        >
                            <div className="flex min-w-0 items-start justify-between gap-3">
                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] font-bold text-cyan-700">
                                        #{shortId(item.id)}
                                    </p>

                                    <h4 className="mt-1 break-words text-sm font-bold text-slate-800">
                                        {item.title}
                                    </h4>

                                    <p className="mt-1 break-words text-[11px] text-slate-400">
                                        {item.category}
                                    </p>
                                </div>

                                <span
                                    className={`shrink-0 rounded-md px-2 py-1 text-[9px] font-bold ${PRIORITY_BADGE[item.priority] ||
                                        FALLBACK_PRIORITY_BADGE
                                        }`}
                                >
                                    {formatPriority(item.priority)}
                                </span>
                            </div>

                            <div className="my-3 border-t border-slate-200/70" />

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className="min-w-0">
                                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                                        Customer
                                    </p>
                                    <p className="mt-1 break-words text-xs font-semibold text-slate-700">
                                        {customer?.name ||
                                            `Customer ${shortId(customerId)}`}
                                    </p>
                                    <p className="mt-1 break-all text-[10px] text-slate-400">
                                        {customer?.email || ""}
                                    </p>
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                                        Assigned to
                                    </p>
                                    <p
                                        className={`mt-1 break-words text-xs font-semibold ${assignedId
                                            ? "text-slate-600"
                                            : "text-rose-600"
                                            }`}
                                    >
                                        {assignedId
                                            ? `User ${shortId(assignedId)}`
                                            : "Unassigned"}
                                    </p>
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                                        Status
                                    </p>
                                    <span
                                        className={`mt-1 inline-flex items-center gap-1.5 text-[10px] font-semibold ${STATUS_TEXT[item.status] ||
                                            FALLBACK_STATUS_TEXT
                                            }`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[item.status] ||
                                                FALLBACK_STATUS_DOT
                                                }`}
                                        />
                                        {formatStatus(item.status)}
                                    </span>
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                                        Updated
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {timeAgo(item.updated_at)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {rows.length === 0 && (
                    <p className="py-10 text-center text-xs text-slate-400">
                        No complaints found.
                    </p>
                )}
            </div>


            <div className="hidden w-full min-w-0 lg:block">
                <table className="w-full table-fixed text-left">
                    <colgroup>
                        <col className="w-[23%]" />
                        <col className="w-[22%]" />
                        <col className="w-[12%]" />
                        <col className="w-[15%]" />
                        <col className="w-[15%]" />
                        <col className="w-[13%]" />
                    </colgroup>

                    <thead>
                        <tr className="bg-slate-50/80 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                            {COLUMNS.map((column, index) => (
                                <th
                                    key={column}
                                    scope="col"
                                    className={`px-3 py-3 ${index === 0 ? "pl-6" : ""
                                        }`}
                                >
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {rows.map((item) => {
                            const {
                                customerId,
                                customer,
                                assignedId,
                            } = renderComplaint(item);

                            return (
                                <tr
                                    key={item.id}
                                    className="transition hover:bg-slate-50/70"
                                >
                                    <td className="min-w-0 px-3 py-4 pl-6">
                                        <p className="text-[11px] font-bold text-cyan-700">
                                            #{shortId(item.id)}
                                        </p>
                                        <p className="mt-1 break-words text-xs font-semibold text-slate-700">
                                            {item.title}
                                        </p>
                                        <p className="mt-1 break-words text-[10px] text-slate-400">
                                            {item.category}
                                        </p>
                                    </td>

                                    <td className="min-w-0 px-3 py-4">
                                        <p className="break-words text-xs font-medium text-slate-600">
                                            {customer?.name ||
                                                `Customer ${shortId(customerId)}`}
                                        </p>
                                        <p className="mt-1 break-all text-[10px] text-slate-400">
                                            {customer?.email || ""}
                                        </p>
                                    </td>

                                    <td className="px-3 py-4">
                                        <span
                                            className={`inline-block max-w-full break-words rounded-md px-2 py-1 text-[9px] font-bold ${PRIORITY_BADGE[item.priority] ||
                                                FALLBACK_PRIORITY_BADGE
                                                }`}
                                        >
                                            {formatPriority(item.priority)}
                                        </span>
                                    </td>

                                    <td className="min-w-0 px-3 py-4">
                                        <span
                                            className={`break-words text-[11px] font-semibold ${assignedId
                                                ? "text-slate-600"
                                                : "text-rose-600"
                                                }`}
                                        >
                                            {assignedId
                                                ? `User ${shortId(assignedId)}`
                                                : "Unassigned"}
                                        </span>
                                    </td>

                                    <td className="px-3 py-4">
                                        <span
                                            className={`inline-flex items-center gap-1.5 text-[10px] font-semibold ${STATUS_TEXT[item.status] ||
                                                FALLBACK_STATUS_TEXT
                                                }`}
                                        >
                                            <span
                                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_DOT[item.status] ||
                                                    FALLBACK_STATUS_DOT
                                                    }`}
                                            />
                                            {formatStatus(item.status)}
                                        </span>
                                    </td>

                                    <td className="break-words px-3 py-4 text-[10px] text-slate-400">
                                        {timeAgo(item.updated_at)}
                                    </td>
                                </tr>
                            );
                        })}

                        {rows.length === 0 && (
                            <tr>
                                <td
                                    colSpan={COLUMNS.length}
                                    className="px-6 py-10 text-center text-xs text-slate-400"
                                >
                                    No complaints found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>


            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 sm:px-6">
                <span className="text-[10px] text-slate-400">
                    Showing {rows.length} of {totalCount} complaints
                </span>

                <button
                    type="button"
                    onClick={onViewAll}
                    className="text-[10px] font-bold text-cyan-700 hover:underline"
                >
                    Open complaint manager
                </button>
            </div>
        </div>
    );
};

export default RecentComplaintsTable;
