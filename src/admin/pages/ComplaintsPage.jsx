
import { useEffect, useMemo, useState } from "react";
import complaintService from "../../services/complaintService";
import accountService from "../../services/accountService";
import ComplaintDetails from "../complaints/ComplaintDetails";

const STATUS_OPTIONS = [
    "OPEN",
    "IN_PROGRESS",
    "RESOLVED",
    "CLOSED",
];

const PRIORITY_OPTIONS = [
    "LOW",
    "MEDIUM",
    "HIGH",
    "CRITICAL",
];

const statusColors = {
    OPEN: "bg-blue-50 text-blue-700 ring-blue-200",
    IN_PROGRESS: "bg-amber-50 text-amber-700 ring-amber-200",
    RESOLVED: "bg-green-50 text-green-700 ring-green-200",
    CLOSED: "bg-gray-100 text-gray-600 ring-gray-200",
};

const priorityColors = {
    LOW: "bg-gray-100 text-gray-700",
    MEDIUM: "bg-blue-50 text-blue-700",
    HIGH: "bg-orange-50 text-orange-700",
    CRITICAL: "bg-red-50 text-red-700",
};

export default function ComplaintsPage() {
    const [complaints, setComplaints] = useState([]);
    const [staff, setStaff] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [priorityFilter, setPriorityFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    useEffect(() => {
        loadPageData();
    }, []);

    const loadPageData = async () => {
        try {
            setLoading(true);
            setError("");

            const [complaintData, staffData] = await Promise.all([
                complaintService.getAllComplaints(),
                accountService.getSupportStaff(),
            ]);

            setComplaints(complaintData);
            setStaff(staffData);
        } catch (err) {
            console.error("Complaint page loading error:", err);
            setError(
                err.response?.data?.detail ||
                "Unable to load complaints. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const filteredComplaints = useMemo(() => {
        return complaints.filter((complaint) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                (complaint.title || "").toLowerCase().includes(searchText) ||
                (complaint.description || "").toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === "ALL" ||
                complaint.status === statusFilter;

            const matchesPriority =
                priorityFilter === "ALL" ||
                complaint.priority === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [complaints, search, statusFilter, priorityFilter]);

    const handleStatusChange = async (complaintId, status) => {
        try {
            setUpdatingId(complaintId);

            const updated = await complaintService.updateComplaintStatus(
                complaintId,
                status
            );

            setComplaints((previous) =>
                previous.map((complaint) =>
                    complaint.id === complaintId
                        ? { ...complaint, ...updated }
                        : complaint
                )
            );

            setSelectedComplaint((previous) =>
                previous?.id === complaintId
                    ? { ...previous, ...updated }
                    : previous
            );
        } catch (err) {
            console.error("Status update error:", err);
            alert(
                err.response?.data?.detail ||
                "Unable to update complaint status."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const handleAssignment = async (complaintId, staffId) => {
        try {
            setUpdatingId(complaintId);

            const updated = await complaintService.assignComplaint(
                complaintId,
                staffId || null
            );

            setComplaints((previous) =>
                previous.map((complaint) =>
                    complaint.id === complaintId
                        ? { ...complaint, ...updated }
                        : complaint
                )
            );

            setSelectedComplaint((previous) =>
                previous?.id === complaintId
                    ? { ...previous, ...updated }
                    : previous
            );
        } catch (err) {
            console.error("Assignment error:", err);
            alert(
                err.response?.data?.detail ||
                "Unable to assign complaint."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="text-sm text-gray-500">Loading complaints...</p>
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 space-y-6">


            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                        Complaint Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        View, assign, and manage customer complaints.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadPageData}
                    className="inline-flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 sm:w-auto"
                >
                    Refresh
                </button>
            </div>

            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}


            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                <SummaryCard
                    title="Total Complaints"
                    value={complaints.length}
                />
                <SummaryCard
                    title="Open Complaints"
                    value={complaints.filter((c) => c.status === "OPEN").length}
                />
                <SummaryCard
                    title="In Progress"
                    value={complaints.filter((c) => c.status === "IN_PROGRESS").length}
                />
            </div>


            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="mb-4">
                    <h2 className="font-semibold text-gray-900">
                        Search and filters
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        Find complaints by title, description, status, or priority.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search complaints..."
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="ALL">All Statuses</option>
                        {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                                {status.replace("_", " ")}
                            </option>
                        ))}
                    </select>

                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="ALL">All Priorities</option>
                        {PRIORITY_OPTIONS.map((priority) => (
                            <option key={priority} value={priority}>
                                {priority}
                            </option>
                        ))}
                    </select>
                </div>
            </div>


            <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 px-4 py-4 sm:px-5">
                    <h2 className="font-semibold text-gray-900">
                        All Complaints
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Showing {filteredComplaints.length} of {complaints.length} complaints
                    </p>
                </div>


                <div className="hidden w-full lg:block">
                    <table className="w-full table-fixed text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="w-[27%] px-5 py-3">Complaint</th>
                                <th className="w-[12%] px-3 py-3">Date</th>
                                <th className="w-[12%] px-3 py-3">Priority</th>
                                <th className="w-[14%] px-3 py-3">Status</th>
                                <th className="w-[17%] px-3 py-3">Assigned Staff</th>
                                <th className="w-[18%] px-3 py-3">Update Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredComplaints.map((complaint) => (
                                <tr key={complaint.id} className="transition hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedComplaint(complaint)}
                                            className="block break-words text-left font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                                        >
                                            {complaint.title}
                                        </button>
                                        <p className="mt-1 line-clamp-2 break-words text-xs text-gray-500">
                                            {complaint.description}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            {complaint.category}
                                        </p>
                                    </td>

                                    <td className="px-3 py-4 text-gray-600">
                                        {formatDate(complaint.created_at)}
                                    </td>

                                    <td className="px-3 py-4">
                                        <StatusBadge
                                            value={complaint.priority}
                                            colors={priorityColors}
                                        />
                                    </td>

                                    <td className="px-3 py-4">
                                        <StatusBadge
                                            value={complaint.status?.replace("_", " ")}
                                            colors={statusColors}
                                            colorKey={complaint.status}
                                        />
                                    </td>

                                    <td className="px-3 py-4">
                                        <select
                                            value={complaint.assigned_to || ""}
                                            disabled={updatingId === complaint.id}
                                            onChange={(e) =>
                                                handleAssignment(complaint.id, e.target.value)
                                            }
                                            className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs disabled:opacity-50"
                                        >
                                            <option value="">Unassigned</option>
                                            {staff.map((member) => (
                                                <option key={member.id} value={member.user}>
                                                    {member.username}
                                                </option>
                                            ))}
                                        </select>
                                    </td>

                                    <td className="px-3 py-4">
                                        <select
                                            value={complaint.status || ""}
                                            disabled={updatingId === complaint.id}
                                            onChange={(e) =>
                                                handleStatusChange(complaint.id, e.target.value)
                                            }
                                            className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs disabled:opacity-50"
                                        >
                                            {STATUS_OPTIONS.map((status) => (
                                                <option key={status} value={status}>
                                                    {status.replace("_", " ")}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>


                <div className="grid grid-cols-1 gap-3 p-3 sm:p-4 lg:hidden">
                    {filteredComplaints.map((complaint) => (
                        <article
                            key={complaint.id}
                            className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                        >
                            <div className="flex min-w-0 items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedComplaint(complaint)}
                                        className="break-words text-left text-sm font-semibold text-indigo-600 hover:underline"
                                    >
                                        {complaint.title}
                                    </button>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {formatDate(complaint.created_at)}
                                    </p>
                                </div>

                                <StatusBadge
                                    value={complaint.priority}
                                    colors={priorityColors}
                                />
                            </div>

                            <p className="mt-3 break-words text-sm leading-6 text-gray-600">
                                {complaint.description}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                <StatusBadge
                                    value={complaint.status?.replace("_", " ")}
                                    colors={statusColors}
                                    colorKey={complaint.status}
                                />
                                <span className="text-xs text-gray-400">
                                    {complaint.category}
                                </span>
                            </div>

                            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-gray-100 pt-4 sm:grid-cols-2">
                                <label className="block min-w-0">
                                    <span className="mb-1.5 block text-xs font-semibold text-gray-600">
                                        Assigned Staff
                                    </span>
                                    <select
                                        value={complaint.assigned_to || ""}
                                        disabled={updatingId === complaint.id}
                                        onChange={(e) =>
                                            handleAssignment(complaint.id, e.target.value)
                                        }
                                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm disabled:opacity-50"
                                    >
                                        <option value="">Unassigned</option>
                                        {staff.map((member) => (
                                            <option key={member.id} value={member.user}>
                                                {member.username}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <label className="block min-w-0">
                                    <span className="mb-1.5 block text-xs font-semibold text-gray-600">
                                        Update Status
                                    </span>
                                    <select
                                        value={complaint.status || ""}
                                        disabled={updatingId === complaint.id}
                                        onChange={(e) =>
                                            handleStatusChange(complaint.id, e.target.value)
                                        }
                                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm disabled:opacity-50"
                                    >
                                        {STATUS_OPTIONS.map((status) => (
                                            <option key={status} value={status}>
                                                {status.replace("_", " ")}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>
                        </article>
                    ))}
                </div>

                {filteredComplaints.length === 0 && (
                    <div className="px-4 py-12 text-center">
                        <p className="font-medium text-gray-700">
                            No complaints found
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Try changing your search or filters.
                        </p>
                    </div>
                )}
            </div>


            {selectedComplaint && (
                <ComplaintDetails
                    complaint={selectedComplaint}
                    staff={staff}
                    onClose={() => setSelectedComplaint(null)}
                />
            )}
        </div>
    );
}

function SummaryCard({ title, value }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                {value}
            </p>
        </div>
    );
}

function StatusBadge({ value, colors, colorKey }) {
    const key = colorKey || value;

    return (
        <span
            className={`inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset sm:text-xs ${colors[key] || "bg-gray-100 text-gray-700 ring-gray-200"
                }`}
        >
            {value}
        </span>
    );
}
