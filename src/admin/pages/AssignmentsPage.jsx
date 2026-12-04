
import { useEffect, useMemo, useState } from "react";
import complaintService from "../../services/complaintService";
import accountService from "../../services/accountService";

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

const getStaffId = (staff) => String(staff.user ?? staff.id ?? "");

const getStaffName = (staff) =>
    staff.username || staff.email || "Support Staff";

const getAssignedStaffName = (complaint, staffList) => {
    if (!complaint.assigned_to) return "Unassigned";

    const assignedStaff = staffList.find(
        (staff) => getStaffId(staff) === String(complaint.assigned_to)
    );

    return assignedStaff ? getStaffName(assignedStaff) : "Unknown staff";
};

const getStatusStyle = (status) => {
    switch (status) {
        case "OPEN":
            return "bg-blue-50 text-blue-700 ring-blue-200";
        case "IN_PROGRESS":
            return "bg-amber-50 text-amber-700 ring-amber-200";
        case "RESOLVED":
            return "bg-green-50 text-green-700 ring-green-200";
        case "CLOSED":
            return "bg-gray-100 text-gray-600 ring-gray-200";
        default:
            return "bg-gray-100 text-gray-600 ring-gray-200";
    }
};

const getPriorityStyle = (priority) => {
    switch (priority) {
        case "CRITICAL":
            return "bg-red-50 text-red-700 ring-red-200";
        case "HIGH":
            return "bg-orange-50 text-orange-700 ring-orange-200";
        case "MEDIUM":
            return "bg-yellow-50 text-yellow-700 ring-yellow-200";
        case "LOW":
            return "bg-green-50 text-green-700 ring-green-200";
        default:
            return "bg-gray-100 text-gray-600 ring-gray-200";
    }
};

function AssignmentsPage() {
    const [complaints, setComplaints] = useState([]);
    const [staff, setStaff] = useState([]);
    const [selectedStaff, setSelectedStaff] = useState({});
    const [assignmentFilter, setAssignmentFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [priorityFilter, setPriorityFilter] = useState("ALL");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [savingId, setSavingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadData = async () => {
        try {
            setLoading(true);
            setError("");

            const [complaintData, staffData] = await Promise.all([
                complaintService.getAllComplaints(),
                accountService.getSupportStaff(),
            ]);

            setComplaints(complaintData);
            setStaff(staffData);

            const selections = {};

            complaintData.forEach((complaint) => {
                selections[complaint.id] = complaint.assigned_to
                    ? String(complaint.assigned_to)
                    : "";
            });

            setSelectedStaff(selections);
        } catch (err) {
            console.error("Assignment page loading error:", err);
            setError(
                "Unable to load complaints or support staff. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const filteredComplaints = useMemo(() => {
        return complaints.filter((complaint) => {
            const isAssigned = Boolean(complaint.assigned_to);

            const matchesAssignment =
                assignmentFilter === "ALL" ||
                (assignmentFilter === "ASSIGNED" && isAssigned) ||
                (assignmentFilter === "UNASSIGNED" && !isAssigned);

            const matchesStatus =
                statusFilter === "ALL" || complaint.status === statusFilter;

            const matchesPriority =
                priorityFilter === "ALL" ||
                complaint.priority === priorityFilter;

            const searchText = search.trim().toLowerCase();

            const matchesSearch =
                !searchText ||
                String(complaint.title || "").toLowerCase().includes(searchText) ||
                String(complaint.category || "").toLowerCase().includes(searchText) ||
                String(complaint.id || "").toLowerCase().includes(searchText);

            return (
                matchesAssignment &&
                matchesStatus &&
                matchesPriority &&
                matchesSearch
            );
        });
    }, [
        complaints,
        assignmentFilter,
        statusFilter,
        priorityFilter,
        search,
    ]);

    const unassignedCount = complaints.filter(
        (complaint) => !complaint.assigned_to
    ).length;

    const assignedCount = complaints.length - unassignedCount;

    const activeAssignments = complaints.filter(
        (complaint) =>
            complaint.assigned_to &&
            ["OPEN", "IN_PROGRESS"].includes(complaint.status)
    ).length;

    const handleStaffChange = (complaintId, staffId) => {
        setSelectedStaff((previous) => ({
            ...previous,
            [complaintId]: staffId,
        }));

        setSuccess("");
        setError("");
    };

    const handleAssignment = async (complaint) => {
        const complaintId = complaint.id;
        const staffId = selectedStaff[complaintId];

        if (!staffId) {
            setError("Please select a support staff member.");
            setSuccess("");
            return;
        }

        if (String(complaint.assigned_to || "") === String(staffId)) {
            setError("This complaint is already assigned to that staff member.");
            setSuccess("");
            return;
        }

        try {
            setSavingId(complaintId);
            setError("");
            setSuccess("");

            const updatedComplaint = await complaintService.assignComplaint(
                complaintId,
                staffId
            );

            const newAssignedId = String(
                updatedComplaint.assigned_to ?? staffId
            );

            setComplaints((previous) =>
                previous.map((item) =>
                    item.id === complaintId
                        ? {
                            ...item,
                            ...updatedComplaint,
                            assigned_to: updatedComplaint.assigned_to ?? staffId,
                        }
                        : item
                )
            );

            setSelectedStaff((previous) => ({
                ...previous,
                [complaintId]: newAssignedId,
            }));

            setSuccess("Complaint assignment updated successfully.");
        } catch (err) {
            console.error("Complaint assignment error:", err);
            setError(
                err.response?.data?.detail ||
                "Unable to update the assignment. Please try again."
            );
        } finally {
            setSavingId(null);
        }
    };

    const renderAssignmentControls = (complaint) => {
        const complaintId = complaint.id;
        const isSaving = savingId === complaintId;
        const selectedId = selectedStaff[complaintId] || "";

        return (
            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <label className="block min-w-0">
                    <span className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Assign Support Staff
                    </span>

                    <select
                        value={selectedId}
                        onChange={(event) =>
                            handleStaffChange(complaintId, event.target.value)
                        }
                        disabled={isSaving || staff.length === 0}
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-gray-100"
                    >
                        <option value="">Select staff</option>

                        {staff.map((member) => (
                            <option
                                key={getStaffId(member)}
                                value={getStaffId(member)}
                            >
                                {getStaffName(member)}
                            </option>
                        ))}
                    </select>
                </label>

                <button
                    type="button"
                    onClick={() => handleAssignment(complaint)}
                    disabled={
                        isSaving ||
                        !selectedId ||
                        String(complaint.assigned_to || "") === String(selectedId)
                    }
                    className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300 sm:w-auto"
                >
                    {isSaving
                        ? "Saving..."
                        : complaint.assigned_to
                            ? "Reassign"
                            : "Assign"}
                </button>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <p className="text-sm text-gray-500">
                    Loading assignment data...
                </p>
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 space-y-6">


            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                        Complaint Assignments
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Distribute complaints across your support team.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={loadData}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 sm:w-auto"
                >
                    Refresh Data
                </button>
            </div>


            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 sm:gap-4">
                <SummaryCard
                    title="Total Complaints"
                    value={complaints.length}
                    color="text-gray-900"
                />

                <SummaryCard
                    title="Assigned"
                    value={assignedCount}
                    color="text-green-600"
                />

                <SummaryCard
                    title="Unassigned"
                    value={unassignedCount}
                    color="text-orange-600"
                />

                <SummaryCard
                    title="Active Assignments"
                    value={activeAssignments}
                    color="text-blue-600"
                />
            </div>


            <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <div>
                    <h2 className="font-semibold text-gray-900">
                        Support Team Workload
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Current complaint distribution across support staff.
                    </p>
                </div>

                {staff.length === 0 ? (
                    <p className="mt-4 text-sm text-gray-500">
                        No support staff members found.
                    </p>
                ) : (
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {staff.map((member) => {
                            const memberId = getStaffId(member);

                            const assignedComplaints = complaints.filter(
                                (complaint) =>
                                    String(complaint.assigned_to || "") === memberId
                            );

                            const activeCount = assignedComplaints.filter(
                                (complaint) =>
                                    ["OPEN", "IN_PROGRESS"].includes(complaint.status)
                            ).length;

                            const resolvedCount = assignedComplaints.filter(
                                (complaint) =>
                                    ["RESOLVED", "CLOSED"].includes(complaint.status)
                            ).length;

                            return (
                                <div
                                    key={memberId}
                                    className="min-w-0 rounded-xl border border-gray-200 bg-gray-50 p-4"
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                                            {getStaffName(member).charAt(0).toUpperCase()}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="break-words font-semibold text-gray-800">
                                                {getStaffName(member)}
                                            </p>
                                            <p className="break-all text-xs text-gray-500">
                                                {member.email || "Support Staff"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-gray-200 pt-3">
                                        <WorkloadValue
                                            label="Assigned"
                                            value={assignedComplaints.length}
                                        />
                                        <WorkloadValue
                                            label="Active"
                                            value={activeCount}
                                        />
                                        <WorkloadValue
                                            label="Resolved"
                                            value={resolvedCount}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>


            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {success}
                </div>
            )}


            <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="mb-4">
                    <h2 className="font-semibold text-gray-900">
                        Search and filters
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        Find complaints and filter by assignment, status, or priority.
                    </p>
                </div>

                <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                    <input
                        type="text"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search complaints..."
                        className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />

                    <select
                        value={assignmentFilter}
                        onChange={(event) =>
                            setAssignmentFilter(event.target.value)
                        }
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="ALL">All Assignments</option>
                        <option value="ASSIGNED">Assigned</option>
                        <option value="UNASSIGNED">Unassigned</option>
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value)}
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                        <option value="ALL">All Statuses</option>
                        <option value="OPEN">Open</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="RESOLVED">Resolved</option>
                        <option value="CLOSED">Closed</option>
                    </select>

                    <select
                        value={priorityFilter}
                        onChange={(event) =>
                            setPriorityFilter(event.target.value)
                        }
                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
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
                        Complaint Distribution
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        {filteredComplaints.length} complaints found
                    </p>
                </div>

                {filteredComplaints.length === 0 ? (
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

                        <div className="hidden w-full lg:block">
                            <table className="w-full table-fixed text-left text-sm">
                                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                                    <tr>
                                        <th className="w-[25%] px-4 py-4">Complaint</th>
                                        <th className="w-[12%] px-3 py-4">Priority</th>
                                        <th className="w-[13%] px-3 py-4">Status</th>
                                        <th className="w-[15%] px-3 py-4">Current Staff</th>
                                        <th className="w-[23%] px-3 py-4">Assign / Reassign</th>
                                        <th className="w-[12%] px-3 py-4">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredComplaints.map((complaint) => {
                                        const complaintId = complaint.id;
                                        const isSaving = savingId === complaintId;
                                        const selectedId = selectedStaff[complaintId] || "";

                                        return (
                                            <tr
                                                key={complaintId}
                                                className="transition hover:bg-gray-50"
                                            >
                                                <td className="break-words px-4 py-4">
                                                    <p className="font-semibold text-gray-800">
                                                        {complaint.title || "Untitled complaint"}
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {complaint.category || "Uncategorized"}
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-400">
                                                        {formatDate(complaint.created_at)}
                                                    </p>
                                                </td>

                                                <td className="px-3 py-4">
                                                    <Badge
                                                        value={complaint.priority || "—"}
                                                        className={getPriorityStyle(complaint.priority)}
                                                    />
                                                </td>

                                                <td className="px-3 py-4">
                                                    <Badge
                                                        value={(complaint.status || "UNKNOWN").replace("_", " ")}
                                                        className={getStatusStyle(complaint.status)}
                                                    />
                                                </td>

                                                <td className="break-words px-3 py-4 font-medium text-gray-700">
                                                    {getAssignedStaffName(complaint, staff)}
                                                </td>

                                                <td className="px-3 py-4">
                                                    <select
                                                        value={selectedId}
                                                        onChange={(event) =>
                                                            handleStaffChange(
                                                                complaintId,
                                                                event.target.value
                                                            )
                                                        }
                                                        disabled={isSaving || staff.length === 0}
                                                        className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-2 py-2 text-xs outline-none focus:border-indigo-500 disabled:bg-gray-100"
                                                    >
                                                        <option value="">Select staff</option>
                                                        {staff.map((member) => (
                                                            <option
                                                                key={getStaffId(member)}
                                                                value={getStaffId(member)}
                                                            >
                                                                {getStaffName(member)}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>

                                                <td className="px-3 py-4">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleAssignment(complaint)}
                                                        disabled={
                                                            isSaving ||
                                                            !selectedId ||
                                                            String(complaint.assigned_to || "") === String(selectedId)
                                                        }
                                                        className="w-full rounded-lg bg-indigo-600 px-2 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                                                    >
                                                        {isSaving
                                                            ? "Saving..."
                                                            : complaint.assigned_to
                                                                ? "Reassign"
                                                                : "Assign"}
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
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
                                        <div className="min-w-0 flex-1">
                                            <h3 className="break-words text-sm font-semibold text-gray-900">
                                                {complaint.title || "Untitled complaint"}
                                            </h3>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {complaint.category || "Uncategorized"}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                Created: {formatDate(complaint.created_at)}
                                            </p>
                                        </div>

                                        <Badge
                                            value={complaint.priority || "—"}
                                            className={getPriorityStyle(complaint.priority)}
                                        />
                                    </div>

                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                        <Badge
                                            value={(complaint.status || "UNKNOWN").replace("_", " ")}
                                            className={getStatusStyle(complaint.status)}
                                        />
                                    </div>

                                    <div className="mt-3 rounded-lg bg-gray-50 p-3">
                                        <p className="text-xs font-medium text-gray-500">
                                            Currently assigned to
                                        </p>
                                        <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                                            {getAssignedStaffName(complaint, staff)}
                                        </p>
                                    </div>

                                    <div className="mt-4 border-t border-gray-100 pt-4">
                                        {renderAssignmentControls(complaint)}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

function SummaryCard({ title, value, color }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className={`mt-2 text-3xl font-bold tracking-tight ${color}`}>
                {value}
            </p>
        </div>
    );
}

function WorkloadValue({ label, value }) {
    return (
        <div className="min-w-0">
            <p className="text-lg font-bold text-gray-900">{value}</p>
            <p className="truncate text-xs text-gray-500">{label}</p>
        </div>
    );
}

function Badge({ value, className }) {
    return (
        <span
            className={`inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset sm:text-xs ${className}`}
        >
            {value}
        </span>
    );
}

export default AssignmentsPage;
