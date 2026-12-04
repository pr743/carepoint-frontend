
import { useEffect, useMemo, useState } from "react";
import complaintService from "../../services/complaintService";

const STATUS_OPTIONS = [
    "OPEN",
    "IN_PROGRESS",
    "RESOLVED",
    "CLOSED",
];

const STATUS_STYLES = {
    OPEN: "bg-blue-50 text-blue-700",
    IN_PROGRESS: "bg-amber-50 text-amber-700",
    RESOLVED: "bg-green-50 text-green-700",
    CLOSED: "bg-gray-100 text-gray-600",
};

const PRIORITY_STYLES = {
    CRITICAL: "bg-red-100 text-red-700",
    HIGH: "bg-orange-50 text-orange-700",
    MEDIUM: "bg-yellow-50 text-yellow-700",
    LOW: "bg-green-50 text-green-700",
};

const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const formatStatus = (status) =>
    (status || "UNKNOWN").replaceAll("_", " ");

function ReportsPage() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [priorityFilter, setPriorityFilter] = useState("ALL");
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    const loadComplaints = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await complaintService.getAllComplaints();
            setComplaints(data);
        } catch (err) {
            console.error("Status monitoring loading error:", err);
            setError("Unable to load complaint monitoring data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadComplaints();
    }, []);

    const stats = useMemo(() => {
        const total = complaints.length;

        const countByStatus = (status) =>
            complaints.filter((item) => item.status === status).length;

        const resolved = countByStatus("RESOLVED");
        const closed = countByStatus("CLOSED");

        return {
            total,
            open: countByStatus("OPEN"),
            inProgress: countByStatus("IN_PROGRESS"),
            resolved,
            closed,
            completed: resolved + closed,
            completionRate: total
                ? Math.round(((resolved + closed) / total) * 100)
                : 0,
        };
    }, [complaints]);

    const filteredComplaints = useMemo(() => {
        return complaints.filter((complaint) => {
            const term = search.trim().toLowerCase();

            const matchesSearch =
                !term ||
                String(complaint.title || "").toLowerCase().includes(term) ||
                String(complaint.category || "").toLowerCase().includes(term) ||
                String(complaint.id || "").toLowerCase().includes(term);

            const matchesStatus =
                statusFilter === "ALL" ||
                complaint.status === statusFilter;

            const matchesPriority =
                priorityFilter === "ALL" ||
                complaint.priority === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [complaints, search, statusFilter, priorityFilter]);

    const getProgress = (status) => {
        switch (status) {
            case "OPEN":
                return 25;
            case "IN_PROGRESS":
                return 50;
            case "RESOLVED":
            case "CLOSED":
                return 100;
            default:
                return 0;
        }
    };

    return (
        <div className="w-full min-w-0 space-y-6">


            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                        Status Monitoring
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Track complaint progress and resolution.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadComplaints}
                    disabled={loading}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                    {loading ? "Refreshing..." : "Refresh Data"}
                </button>
            </div>


            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}


            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <SummaryCard title="Total Complaints" value={stats.total} color="text-gray-900" />
                <SummaryCard title="Open" value={stats.open} color="text-blue-600" />
                <SummaryCard title="In Progress" value={stats.inProgress} color="text-amber-600" />
                <SummaryCard title="Resolved" value={stats.resolved} color="text-green-600" />
                <SummaryCard title="Closed" value={stats.closed} color="text-gray-600" />
            </div>


            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Resolution Overview
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Percentage of complaints resolved or closed.
                        </p>
                    </div>

                    <p className="text-2xl font-bold text-green-600">
                        {stats.completionRate}%
                    </p>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                        className="h-full rounded-full bg-green-500 transition-all duration-500"
                        style={{ width: `${stats.completionRate}%` }}
                    />
                </div>

                <p className="mt-2 text-xs text-gray-500">
                    {stats.completed} of {stats.total} complaints completed
                </p>
            </div>


            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <h2 className="mb-4 font-semibold text-gray-900">
                    Filter Complaints
                </h2>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input
                        type="text"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search complaints..."
                        className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <select
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value)}
                        className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500"
                    >
                        <option value="ALL">All Statuses</option>
                        {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                                {formatStatus(status)}
                            </option>
                        ))}
                    </select>

                    <select
                        value={priorityFilter}
                        onChange={(event) => setPriorityFilter(event.target.value)}
                        className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-blue-500"
                    >
                        <option value="ALL">All Priorities</option>
                        <option value="CRITICAL">Critical</option>
                        <option value="HIGH">High</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="LOW">Low</option>
                    </select>
                </div>
            </div>


            <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 px-4 py-4 sm:px-5">
                    <h2 className="font-semibold text-gray-900">
                        Complaint Progress
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        {filteredComplaints.length} complaints found
                    </p>
                </div>

                {loading ? (
                    <div className="px-5 py-12 text-center text-sm text-gray-500">
                        Loading complaint data...
                    </div>
                ) : filteredComplaints.length === 0 ? (
                    <div className="px-5 py-12 text-center">
                        <p className="font-medium text-gray-700">
                            No complaints found
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Try changing your search or filters.
                        </p>
                    </div>
                ) : (
                    <>

                        <div className="grid grid-cols-1 gap-3 p-3 md:hidden">
                            {filteredComplaints.map((complaint) => {
                                const progress = getProgress(complaint.status);

                                return (
                                    <div
                                        key={complaint.id}
                                        className="min-w-0 rounded-xl border border-gray-200 p-4"
                                    >
                                        <div className="flex min-w-0 items-start justify-between gap-3">
                                            <div className="min-w-0 flex-1">
                                                <h3 className="break-words font-semibold text-gray-900">
                                                    {complaint.title || "Untitled complaint"}
                                                </h3>
                                                <p className="mt-1 break-words text-xs text-gray-500">
                                                    {complaint.category || "Uncategorized"}
                                                </p>
                                            </div>

                                            <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[complaint.status] || "bg-gray-100 text-gray-600"}`}>
                                                {formatStatus(complaint.status)}
                                            </span>
                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${PRIORITY_STYLES[complaint.priority] || "bg-gray-100 text-gray-600"}`}>
                                                {complaint.priority || "No priority"}
                                            </span>
                                            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                                                {formatDate(complaint.created_at)}
                                            </span>
                                        </div>

                                        <div className="mt-4">
                                            <div className="mb-2 flex justify-between text-xs text-gray-500">
                                                <span>Progress</span>
                                                <span>{progress}%</span>
                                            </div>
                                            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                                                <div
                                                    className="h-full rounded-full bg-blue-500"
                                                    style={{ width: `${progress}%` }}
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setSelectedComplaint(complaint)}
                                            className="mt-4 w-full rounded-lg bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                        >
                                            View Details
                                        </button>
                                    </div>
                                );
                            })}
                        </div>


                        <div className="hidden w-full min-w-0 md:block">
                            <table className="w-full table-fixed text-left text-sm">
                                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                    <tr>
                                        <th className="w-[24%] px-3 py-4 lg:px-4">Complaint</th>
                                        <th className="w-[13%] px-3 py-4">Priority</th>
                                        <th className="w-[15%] px-3 py-4">Status</th>
                                        <th className="w-[20%] px-3 py-4">Progress</th>
                                        <th className="w-[14%] px-3 py-4">Created</th>
                                        <th className="w-[14%] px-3 py-4">Details</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredComplaints.map((complaint) => {
                                        const progress = getProgress(complaint.status);

                                        return (
                                            <tr
                                                key={complaint.id}
                                                className="transition hover:bg-gray-50"
                                            >
                                                <td className="px-3 py-4 lg:px-4">
                                                    <p className="break-words font-semibold text-gray-800">
                                                        {complaint.title || "Untitled complaint"}
                                                    </p>
                                                    <p className="mt-1 break-words text-xs text-gray-500">
                                                        {complaint.category || "Uncategorized"}
                                                    </p>
                                                </td>

                                                <td className="break-words px-3 py-4">
                                                    <span className={`inline-block rounded-full px-2 py-1 text-xs font-semibold ${PRIORITY_STYLES[complaint.priority] || "bg-gray-100 text-gray-600"}`}>
                                                        {complaint.priority || "—"}
                                                    </span>
                                                </td>

                                                <td className="px-3 py-4">
                                                    <span className={`inline-block rounded-full px-2 py-1 text-xs font-semibold ${STATUS_STYLES[complaint.status] || "bg-gray-100 text-gray-600"}`}>
                                                        {formatStatus(complaint.status)}
                                                    </span>
                                                </td>

                                                <td className="px-3 py-4">
                                                    <div className="flex min-w-0 items-center gap-2">
                                                        <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-gray-100">
                                                            <div
                                                                className="h-full rounded-full bg-blue-500"
                                                                style={{ width: `${progress}%` }}
                                                            />
                                                        </div>
                                                        <span className="shrink-0 text-xs text-gray-500">
                                                            {progress}%
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="px-3 py-4 text-gray-600">
                                                    {formatDate(complaint.created_at)}
                                                </td>

                                                <td className="px-3 py-4">
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedComplaint(complaint)}
                                                        className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                                                    >
                                                        View details
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>


            {selectedComplaint && (
                <ComplaintDetails
                    complaint={selectedComplaint}
                    onClose={() => setSelectedComplaint(null)}
                />
            )}
        </div>
    );
}

function SummaryCard({ title, value, color }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>
            <h2 className={`mt-2 text-3xl font-bold ${color}`}>
                {value}
            </h2>
        </div>
    );
}

function ComplaintDetails({ complaint, onClose }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-gray-200 bg-white p-4 sm:p-6">
                    <div className="min-w-0">
                        <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                            Complaint Details
                        </h2>
                        <p className="mt-1 break-all text-xs text-gray-500">
                            Complaint ID: {complaint.id}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="shrink-0 rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-100"
                    >
                        ✕
                    </button>
                </div>

                <div className="space-y-5 p-4 sm:p-6">
                    <DetailItem
                        label="Title"
                        value={complaint.title || "—"}
                    />

                    <DetailItem
                        label="Description"
                        value={complaint.description || "No description available."}
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <DetailItem
                            label="Category"
                            value={complaint.category || "—"}
                        />
                        <DetailItem
                            label="Priority"
                            value={complaint.priority || "—"}
                        />
                        <DetailItem
                            label="Status"
                            value={formatStatus(complaint.status)}
                        />
                        <DetailItem
                            label="Created"
                            value={formatDate(complaint.created_at)}
                        />
                    </div>
                </div>

                <div className="flex justify-end border-t border-gray-200 p-4 sm:px-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800 sm:w-auto"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

function DetailItem({ label, value }) {
    return (
        <div className="min-w-0">
            <p className="text-xs font-semibold uppercase text-gray-500">
                {label}
            </p>
            <p className="mt-1 break-words text-sm text-gray-800">
                {value}
            </p>
        </div>
    );
}

export default ReportsPage;
