
import { useEffect, useMemo, useState } from "react";
import accountService from "../../services/accountService";
import complaintService from "../../services/complaintService";

export default function StaffPage() {
    const [staff, setStaff] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedStaff, setSelectedStaff] = useState(null);

    const [showCreateForm, setShowCreateForm] = useState(false);
    const [creating, setCreating] = useState(false);
    const [createMessage, setCreateMessage] = useState("");
    const [newStaff, setNewStaff] = useState({
        username: "",
        email: "",
        password: "",
        phone: "",
    });

    useEffect(() => {
        loadStaffData();
    }, []);

    const loadStaffData = async () => {
        try {
            setLoading(true);
            setError("");

            const [staffData, complaintData] = await Promise.all([
                accountService.getSupportStaff(),
                complaintService.getAllComplaints(),
            ]);

            setStaff(staffData);
            setComplaints(complaintData);
        } catch (err) {
            console.error("Staff loading error:", err);
            setError(
                err.response?.data?.detail ||
                "Unable to load support staff."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleCreateStaff = async (e) => {
        e.preventDefault();

        try {
            setCreating(true);
            setCreateMessage("");
            setError("");

            await accountService.createSupportStaff(newStaff);

            setCreateMessage("Support staff account created successfully.");

            setNewStaff({
                username: "",
                email: "",
                password: "",
                phone: "",
            });

            await loadStaffData();
        } catch (err) {
            console.error("Support staff creation error:", err);

            const errors = err.response?.data;
            const errorMessage = errors
                ? Object.entries(errors)
                    .map(([field, messages]) =>
                        `${field}: ${Array.isArray(messages)
                            ? messages.join(", ")
                            : messages}`
                    )
                    .join(" | ")
                : "Unable to create support staff account.";

            setCreateMessage(errorMessage);
        } finally {
            setCreating(false);
        }
    };

    const filteredStaff = useMemo(() => {
        const searchText = search.trim().toLowerCase();

        return staff.filter((member) => (
            (member.username || "").toLowerCase().includes(searchText) ||
            (member.email || "").toLowerCase().includes(searchText)
        ));
    }, [staff, search]);

    const getStaffComplaints = (member) =>
        complaints.filter(
            (complaint) =>
                String(complaint.assigned_to) === String(member.user)
        );

    const getStaffStats = (member) => {
        const assigned = getStaffComplaints(member);

        return {
            total: assigned.length,
            open: assigned.filter((c) => c.status === "OPEN").length,
            inProgress: assigned.filter(
                (c) => c.status === "IN_PROGRESS"
            ).length,
            resolved: assigned.filter(
                (c) => c.status === "RESOLVED"
            ).length,
            closed: assigned.filter((c) => c.status === "CLOSED").length,
        };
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

    const totalAssigned = complaints.filter(
        (complaint) => complaint.assigned_to
    ).length;

    const unassigned = complaints.filter(
        (complaint) => !complaint.assigned_to
    ).length;

    const resolvedComplaints = complaints.filter(
        (complaint) =>
            complaint.status === "RESOLVED" ||
            complaint.status === "CLOSED"
    ).length;

    if (loading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <p className="text-sm text-gray-500">
                    Loading support staff...
                </p>
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 space-y-6">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                        Support Staff Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage your support team and monitor their workload.
                    </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => {
                            setShowCreateForm(!showCreateForm);
                            setCreateMessage("");
                        }}
                        className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
                    >
                        {showCreateForm ? "Close Form" : "+ Add Support Staff"}
                    </button>

                    <button
                        type="button"
                        onClick={loadStaffData}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 sm:w-auto"
                    >
                        Refresh
                    </button>
                </div>
            </div>

            {showCreateForm && (
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                    <h2 className="text-lg font-bold text-gray-900">
                        Create Support Staff Account
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Enter the details for the new Support Staff member.
                    </p>

                    <form onSubmit={handleCreateStaff} className="mt-5 space-y-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    required
                                    maxLength={150}
                                    value={newStaff.username}
                                    onChange={(e) =>
                                        setNewStaff({
                                            ...newStaff,
                                            username: e.target.value,
                                        })
                                    }
                                    placeholder="Enter username"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={newStaff.email}
                                    onChange={(e) =>
                                        setNewStaff({
                                            ...newStaff,
                                            email: e.target.value,
                                        })
                                    }
                                    placeholder="Enter email address"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    required
                                    minLength={8}
                                    value={newStaff.password}
                                    onChange={(e) =>
                                        setNewStaff({
                                            ...newStaff,
                                            password: e.target.value,
                                        })
                                    }
                                    placeholder="Minimum 8 characters"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    maxLength={20}
                                    value={newStaff.phone}
                                    onChange={(e) =>
                                        setNewStaff({
                                            ...newStaff,
                                            phone: e.target.value,
                                        })
                                    }
                                    placeholder="Enter phone number"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>
                        </div>

                        {createMessage && (
                            <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-3 text-sm text-indigo-800">
                                {createMessage}
                            </div>
                        )}

                        <div className="flex flex-col justify-end gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => setShowCreateForm(false)}
                                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={creating}
                                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {creating ? "Creating..." : "Create Support Account"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SummaryCard title="Total Support Staff" value={staff.length} color="indigo" />
                <SummaryCard title="Assigned Complaints" value={totalAssigned} color="blue" />
                <SummaryCard title="Unassigned Complaints" value={unassigned} color="amber" />
                <SummaryCard title="Resolved Complaints" value={resolvedComplaints} color="green" />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Search Support Staff
                </label>

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by username or email..."
                    className="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
            </div>

            <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 px-4 py-4 sm:px-5">
                    <h2 className="font-semibold text-gray-900">
                        Support Team
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Showing {filteredStaff.length} of {staff.length} support staff
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 p-3 md:hidden">
                    {filteredStaff.map((member) => {
                        const stats = getStaffStats(member);

                        return (
                            <div key={member.id} className="min-w-0 rounded-xl border border-gray-200 p-4">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                                        {(member.username || "S").charAt(0).toUpperCase()}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="break-words font-semibold text-gray-900">
                                            {member.username || "Unnamed Staff"}
                                        </h3>
                                        <p className="mt-1 break-all text-xs text-gray-500">
                                            {member.email || "—"}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 border-t border-gray-100 pt-4">
                                    <p className="text-xs text-gray-400">Phone Number</p>
                                    <p className="mt-1 break-words text-sm text-gray-700">
                                        {member.phone || "—"}
                                    </p>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    <WorkloadValue label="Total Assigned" value={stats.total} color="indigo" />
                                    <WorkloadValue label="Open" value={stats.open} color="blue" />
                                    <WorkloadValue label="In Progress" value={stats.inProgress} color="amber" />
                                    <WorkloadValue label="Resolved / Closed" value={stats.resolved + stats.closed} color="green" />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedStaff(member)}
                                    className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                                >
                                    View Workload
                                </button>
                            </div>
                        );
                    })}

                    {filteredStaff.length === 0 && (
                        <div className="py-10 text-center text-sm text-gray-500">
                            No support staff found.
                        </div>
                    )}
                </div>

                <div className="hidden w-full min-w-0 md:block">
                    <table className="w-full table-fixed text-left text-sm">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="w-[23%] px-3 py-4 lg:px-4">Staff Member</th>
                                <th className="w-[14%] px-3 py-4">Phone</th>
                                <th className="w-[13%] px-3 py-4">Assigned</th>
                                <th className="w-[10%] px-3 py-4">Open</th>
                                <th className="w-[14%] px-3 py-4">In Progress</th>
                                <th className="w-[13%] px-3 py-4">Resolved</th>
                                <th className="w-[13%] px-3 py-4">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredStaff.map((member) => {
                                const stats = getStaffStats(member);

                                return (
                                    <tr key={member.id} className="transition hover:bg-gray-50">
                                        <td className="px-3 py-4 lg:px-4">
                                            <div className="flex min-w-0 items-center gap-2">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                                                    {(member.username || "S").charAt(0).toUpperCase()}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="break-words font-semibold text-gray-900">
                                                        {member.username}
                                                    </p>
                                                    <p className="break-all text-xs text-gray-500">
                                                        {member.email || "—"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="break-words px-3 py-4 text-gray-600">
                                            {member.phone || "—"}
                                        </td>

                                        <td className="px-3 py-4">
                                            <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                                {stats.total}
                                            </span>
                                        </td>

                                        <td className="px-3 py-4 font-medium text-blue-700">{stats.open}</td>
                                        <td className="px-3 py-4 font-medium text-amber-700">{stats.inProgress}</td>
                                        <td className="px-3 py-4 font-medium text-green-700">
                                            {stats.resolved + stats.closed}
                                        </td>

                                        <td className="px-3 py-4">
                                            <button
                                                type="button"
                                                onClick={() => setSelectedStaff(member)}
                                                className="rounded-lg bg-indigo-50 px-2.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                            >
                                                View Workload
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}

                            {filteredStaff.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-5 py-12 text-center text-gray-500">
                                        No support staff found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedStaff && (
                <StaffWorkload
                    member={selectedStaff}
                    complaints={getStaffComplaints(selectedStaff)}
                    stats={getStaffStats(selectedStaff)}
                    formatDate={formatDate}
                    onClose={() => setSelectedStaff(null)}
                />
            )}
        </div>
    );
}

function SummaryCard({ title, value, color }) {
    const colors = {
        indigo: "bg-indigo-50 text-indigo-700",
        blue: "bg-blue-50 text-blue-700",
        amber: "bg-amber-50 text-amber-700",
        green: "bg-green-50 text-green-700",
    };

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${colors[color]}`}>
                <span className="text-lg font-bold">#</span>
            </div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
        </div>
    );
}

function WorkloadValue({ label, value, color }) {
    const colors = {
        indigo: "text-indigo-700",
        blue: "text-blue-700",
        amber: "text-amber-700",
        green: "text-green-700",
    };

    return (
        <div className="min-w-0 rounded-lg bg-gray-50 p-3">
            <p className="break-words text-xs text-gray-500">{label}</p>
            <p className={`mt-1 text-xl font-bold ${colors[color]}`}>{value}</p>
        </div>
    );
}

function StaffWorkload({ member, complaints, stats, formatDate, onClose }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-6 sm:py-5">
                    <div className="min-w-0">
                        <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                            Staff Workload
                        </h2>
                        <p className="mt-1 break-words text-xs text-gray-500 sm:text-sm">
                            {member.username} · {member.email}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="shrink-0 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100"
                    >
                        ✕
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4 sm:p-6">
                    <WorkloadCard title="Total" value={stats.total} />
                    <WorkloadCard title="Open" value={stats.open} />
                    <WorkloadCard title="In Progress" value={stats.inProgress} />
                    <WorkloadCard title="Resolved / Closed" value={stats.resolved + stats.closed} />
                </div>

                <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                    <h3 className="font-semibold text-gray-900">Assigned Complaints</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        {complaints.length} complaints assigned to this staff member.
                    </p>

                    <div className="mt-4 space-y-3">
                        {complaints.length > 0 ? (
                            complaints.map((complaint) => (
                                <div key={complaint.id} className="min-w-0 rounded-xl border border-gray-200 p-4">
                                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                                        <h4 className="break-words font-semibold text-gray-900">
                                            {complaint.title || "Untitled complaint"}
                                        </h4>
                                        <span className="w-fit shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                            {complaint.status?.replace("_", " ") || "Unknown"}
                                        </span>
                                    </div>

                                    <p className="mt-2 break-words text-sm text-gray-600">
                                        {complaint.description || "No description available."}
                                    </p>

                                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                                        <span>Priority: {complaint.priority || "—"}</span>
                                        <span>Category: {complaint.category || "—"}</span>
                                        <span>Created: {formatDate(complaint.created_at)}</span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                                No complaints are currently assigned to this staff member.
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex justify-end border-t border-gray-200 px-4 py-4 sm:px-6">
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

function WorkloadCard({ title, value }) {
    return (
        <div className="min-w-0 rounded-xl bg-gray-50 p-4">
            <p className="break-words text-xs text-gray-500">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );
}
