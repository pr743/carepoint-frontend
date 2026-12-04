
import { useEffect, useMemo, useState } from "react";
import complaintService from "../../services/complaintService";
import accountService from "../../services/accountService";

const STATUS_COLORS = {
    OPEN: "bg-blue-500",
    IN_PROGRESS: "bg-amber-500",
    RESOLVED: "bg-emerald-500",
    CLOSED: "bg-slate-500",
};

const PRIORITY_COLORS = {
    CRITICAL: "bg-red-500",
    HIGH: "bg-orange-500",
    MEDIUM: "bg-amber-500",
    LOW: "bg-emerald-500",
};

const formatStatus = (value) =>
    (value || "UNKNOWN").replaceAll("_", " ");

function getStaffId(staff) {
    return String(staff.user ?? staff.id ?? "");
}

export default function AnalyticsPage() {
    const [complaints, setComplaints] = useState([]);
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const loadAnalytics = async () => {
            try {
                setLoading(true);
                setError("");

                const [complaintData, staffData] = await Promise.all([
                    complaintService.getAllComplaints(),
                    accountService.getSupportStaff(),
                ]);

                if (active) {
                    setComplaints(complaintData);
                    setStaff(staffData);
                }
            } catch (err) {
                console.error("Analytics loading error:", err);

                if (active) {
                    setError(
                        "Unable to load analytics. Please check your API connection."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadAnalytics();

        return () => {
            active = false;
        };
    }, []);

    const analytics = useMemo(() => {
        const total = complaints.length;

        const countStatus = (status) =>
            complaints.filter((item) => item.status === status).length;

        const completed =
            countStatus("RESOLVED") + countStatus("CLOSED");

        const resolutionRate = total
            ? Math.round((completed / total) * 100)
            : 0;

        const statuses = [
            "OPEN",
            "IN_PROGRESS",
            "RESOLVED",
            "CLOSED",
        ].map((status) => ({
            name: status,
            count: countStatus(status),
            color: STATUS_COLORS[status],
        }));

        const priorities = [
            "CRITICAL",
            "HIGH",
            "MEDIUM",
            "LOW",
        ].map((priority) => ({
            name: priority,
            count: complaints.filter(
                (item) => item.priority === priority
            ).length,
            color: PRIORITY_COLORS[priority],
        }));

        const categoryCounts = {};

        complaints.forEach((complaint) => {
            const category = complaint.category || "Uncategorized";
            categoryCounts[category] =
                (categoryCounts[category] || 0) + 1;
        });

        const categories = Object.entries(categoryCounts)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);

        return {
            total,
            completed,
            open: countStatus("OPEN"),
            inProgress: countStatus("IN_PROGRESS"),
            resolutionRate,
            statuses,
            priorities,
            categories,
        };
    }, [complaints]);

    const staffPerformance = useMemo(() => {
        return staff.map((member) => {
            const memberId = getStaffId(member);

            const assigned = complaints.filter(
                (complaint) =>
                    String(complaint.assigned_to ?? "") === memberId
            );

            const resolved = assigned.filter(
                (complaint) =>
                    complaint.status === "RESOLVED" ||
                    complaint.status === "CLOSED"
            ).length;

            return {
                id: memberId,
                name: member.username || member.email || "Support Staff",
                email: member.email || "—",
                total: assigned.length,
                open: assigned.filter(
                    (item) => item.status === "OPEN"
                ).length,
                inProgress: assigned.filter(
                    (item) => item.status === "IN_PROGRESS"
                ).length,
                resolved,
            };
        }).sort((a, b) => b.total - a.total);
    }, [staff, complaints]);

    const unassignedCount = complaints.filter(
        (complaint) => !complaint.assigned_to
    ).length;

    if (loading) {
        return (
            <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-gray-200 bg-white">
                <p className="text-sm text-gray-500">
                    Loading reports and analytics...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
                {error}
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 space-y-6">


            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                        Reports & Analytics
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Measure complaint trends and support team performance.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 sm:w-auto"
                >
                    Refresh Reports
                </button>
            </div>


            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 sm:gap-4">
                <SummaryCard
                    label="Total Complaints"
                    value={analytics.total}
                    color="text-gray-900"
                />

                <SummaryCard
                    label="Resolved / Closed"
                    value={analytics.completed}
                    color="text-emerald-600"
                />

                <SummaryCard
                    label="Active Complaints"
                    value={analytics.open + analytics.inProgress}
                    color="text-blue-600"
                />

                <SummaryCard
                    label="Resolution Rate"
                    value={`${analytics.resolutionRate}%`}
                    color="text-violet-600"
                />
            </div>


            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            Overall Resolution Performance
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Share of complaints resolved or closed.
                        </p>
                    </div>

                    <span className="text-2xl font-bold text-emerald-600">
                        {analytics.resolutionRate}%
                    </span>
                </div>

                <div
                    className="mt-5 h-3 overflow-hidden rounded-full bg-gray-100"
                    role="progressbar"
                    aria-valuenow={analytics.resolutionRate}
                    aria-valuemin={0}
                    aria-valuemax={100}
                >
                    <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{
                            width: `${analytics.resolutionRate}%`,
                        }}
                    />
                </div>

                <p className="mt-2 text-xs text-gray-500">
                    {analytics.completed} completed out of {analytics.total} complaints
                </p>
            </div>


            <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2 sm:gap-6">
                <DistributionCard
                    title="Complaint Status Distribution"
                    items={analytics.statuses}
                    total={analytics.total}
                    formatLabel={formatStatus}
                />

                <DistributionCard
                    title="Complaint Priority Distribution"
                    items={analytics.priorities}
                    total={analytics.total}
                />
            </div>


            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <div>
                    <h2 className="font-semibold text-gray-900">
                        Complaint Category Analysis
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Number of complaints recorded in each category.
                    </p>
                </div>

                {analytics.categories.length === 0 ? (
                    <p className="py-8 text-center text-sm text-gray-500">
                        No category data available.
                    </p>
                ) : (
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {analytics.categories.map((item) => (
                            <div
                                key={item.name}
                                className="min-w-0 rounded-xl border border-gray-200 bg-gray-50 p-4"
                            >
                                <p className="break-words text-sm font-medium text-gray-600">
                                    {item.name}
                                </p>

                                <p className="mt-2 text-2xl font-bold text-gray-900">
                                    {item.count}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                    Complaints
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>


            <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="border-b border-gray-200 px-4 py-4 sm:px-5">
                    <h2 className="font-semibold text-gray-900">
                        Support Staff Performance
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Complaint workload and current resolution counts.
                    </p>
                </div>

                {staffPerformance.length === 0 ? (
                    <p className="p-8 text-center text-sm text-gray-500">
                        No support staff records available.
                    </p>
                ) : (
                    <>

                        <div className="hidden lg:block">
                            <table className="w-full table-fixed text-left text-sm">
                                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                                    <tr>
                                        <th className="w-[30%] px-5 py-4">
                                            Staff Member
                                        </th>
                                        <th className="w-[17%] px-3 py-4">
                                            Total Assigned
                                        </th>
                                        <th className="w-[13%] px-3 py-4">
                                            Open
                                        </th>
                                        <th className="w-[18%] px-3 py-4">
                                            In Progress
                                        </th>
                                        <th className="w-[22%] px-3 py-4">
                                            Resolved / Closed
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {staffPerformance.map((member) => (
                                        <tr
                                            key={member.id}
                                            className="transition hover:bg-gray-50"
                                        >
                                            <td className="min-w-0 px-5 py-4">
                                                <p className="break-words font-semibold text-gray-800">
                                                    {member.name}
                                                </p>
                                                <p className="mt-1 break-all text-xs text-gray-500">
                                                    {member.email}
                                                </p>
                                            </td>

                                            <td className="px-3 py-4 font-semibold text-gray-800">
                                                {member.total}
                                            </td>

                                            <td className="px-3 py-4 text-gray-700">
                                                {member.open}
                                            </td>

                                            <td className="px-3 py-4 text-gray-700">
                                                {member.inProgress}
                                            </td>

                                            <td className="px-3 py-4 font-semibold text-emerald-700">
                                                {member.resolved}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>


                        <div className="grid grid-cols-1 gap-3 p-3 sm:p-4 lg:hidden">
                            {staffPerformance.map((member) => (
                                <div
                                    key={member.id}
                                    className="min-w-0 rounded-xl border border-gray-200 bg-white p-4"
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                                            {member.name.charAt(0).toUpperCase()}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="break-words text-sm font-semibold text-gray-900">
                                                {member.name}
                                            </p>
                                            <p className="break-all text-xs text-gray-500">
                                                {member.email}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 sm:grid-cols-4">
                                        <PerformanceValue
                                            label="Total Assigned"
                                            value={member.total}
                                        />
                                        <PerformanceValue
                                            label="Open"
                                            value={member.open}
                                        />
                                        <PerformanceValue
                                            label="In Progress"
                                            value={member.inProgress}
                                        />
                                        <PerformanceValue
                                            label="Resolved"
                                            value={member.resolved}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>


            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <h2 className="font-semibold text-gray-900">
                    Assignment Overview
                </h2>

                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                        Complaints without an assigned support staff member
                    </p>

                    <span className="text-2xl font-bold text-orange-600">
                        {unassignedCount}
                    </span>
                </div>
            </div>
        </div>
    );
}

function SummaryCard({ label, value, color }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
                {label}
            </p>
            <p className={`mt-2 text-3xl font-bold tracking-tight ${color}`}>
                {value}
            </p>
        </div>
    );
}

function DistributionCard({ title, items, total, formatLabel = (value) => value }) {
    return (
        <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <h2 className="font-semibold text-gray-900">
                {title}
            </h2>

            <div className="mt-5 space-y-5">
                {items.map((item) => {
                    const percentage = total
                        ? (item.count / total) * 100
                        : 0;

                    return (
                        <div key={item.name}>
                            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                                <span className="break-words text-gray-600">
                                    {formatLabel(item.name)}
                                </span>

                                <span className="shrink-0 font-semibold text-gray-800">
                                    {item.count}
                                </span>
                            </div>

                            <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                                <div
                                    className={`h-full rounded-full ${item.color} transition-all duration-500`}
                                    style={{
                                        width: `${percentage}%`,
                                    }}
                                />
                            </div>

                            <p className="mt-1 text-right text-[11px] text-gray-400">
                                {percentage.toFixed(1)}%
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function PerformanceValue({ label, value }) {
    return (
        <div className="min-w-0">
            <p className="text-xl font-bold text-gray-900">
                {value}
            </p>
            <p className="mt-1 break-words text-xs text-gray-500">
                {label}
            </p>
        </div>
    );
}
