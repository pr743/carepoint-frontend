
import { useEffect, useState } from "react";
import {
    X,
    User,
    Calendar,
    Tag,
    AlertCircle,
    FileText,
    Loader2,
    Save,
    Mail,
    Phone,
    MapPin,
    MessageSquare,
    ShieldCheck,
    Clock,
    CheckCircle2,
    Hash,
    ChevronDown,
} from "lucide-react";

import complaintService from "../../services/complaintService";
import ComplaintNotes from "../components/AddComplaintNote";
import ComplaintTimeline from "./ComplaintTimeline";

const ComplaintDetails = ({
    complaint,
    customer,
    onClose,
    onUpdated,
}) => {
    const [status, setStatus] = useState(complaint.status);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [activityRefreshKey, setActivityRefreshKey] = useState(0);

    useEffect(() => {
        setStatus(complaint.status);
        setError("");
        setSuccess("");
    }, [complaint.id, complaint.status]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape" && !saving) onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onClose, saving]);

    const handleStatusUpdate = async () => {
        if (status === complaint.status) return;

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const updatedComplaint =
                await complaintService.updateComplaintStatus(
                    complaint.id,
                    status
                );

            onUpdated?.(updatedComplaint);
            setSuccess("Complaint status updated successfully.");
            setActivityRefreshKey((previous) => previous + 1);
        } catch (err) {
            setError(
                err.response?.data?.status ||
                err.response?.data?.detail ||
                "Unable to update complaint status."
            );
        } finally {
            setSaving(false);
        }
    };

    const statusLabels = {
        OPEN: "Open",
        IN_PROGRESS: "In Progress",
        RESOLVED: "Resolved",
        CLOSED: "Closed",
    };

    const statusStyles = {
        OPEN: "bg-amber-50 text-amber-700 border-amber-200",
        IN_PROGRESS: "bg-blue-50 text-blue-700 border-blue-200",
        RESOLVED: "bg-emerald-50 text-emerald-700 border-emerald-200",
        CLOSED: "bg-slate-100 text-slate-600 border-slate-200",
    };

    const priorityStyles = {
        LOW: "bg-slate-100 text-slate-600",
        MEDIUM: "bg-blue-50 text-blue-700",
        HIGH: "bg-orange-50 text-orange-700",
        CRITICAL: "bg-red-50 text-red-700",
    };

    const formatDate = (value) => {
        if (!value) return "Not available";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return "Not available";

        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const initials = (name = "Customer") =>
        name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase())
            .join("");

    const getStatusOptions = () => {
        switch (complaint.status) {
            case "OPEN":
                return [
                    { value: "OPEN", label: "Open" },
                    { value: "IN_PROGRESS", label: "In Progress" },
                ];
            case "IN_PROGRESS":
                return [
                    { value: "IN_PROGRESS", label: "In Progress" },
                    { value: "RESOLVED", label: "Resolved" },
                ];
            case "RESOLVED":
                return [
                    { value: "RESOLVED", label: "Resolved" },
                    { value: "CLOSED", label: "Closed" },
                ];
            default:
                return [{ value: "CLOSED", label: "Closed" }];
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-0 backdrop-blur-sm sm:p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !saving) {
                    onClose();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="complaint-details-title"
                className="flex h-full w-full flex-col overflow-hidden bg-[#f5f7fb] shadow-2xl sm:h-[92vh] sm:max-w-5xl sm:rounded-2xl"
            >

                <header className="relative shrink-0 overflow-hidden bg-[#14233b] px-5 py-5 text-white sm:px-8">
                    <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
                    <div className="relative flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <div className="mb-3 flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                                    <FileText size={15} />
                                </span>
                                <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-blue-200">
                                    Support workspace / Case details
                                </span>
                            </div>

                            <h2
                                id="complaint-details-title"
                                className="text-xl font-bold tracking-tight sm:text-2xl"
                            >
                                Complaint details
                            </h2>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                                <Hash size={13} />
                                <span className="font-mono">
                                    {complaint.id}
                                </span>
                                <span className="text-slate-500">•</span>
                                <span>{formatDate(complaint.created_at)}</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            aria-label="Close complaint details"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-slate-300 transition hover:bg-white/15 hover:text-white disabled:opacity-50"
                        >
                            <X size={19} />
                        </button>
                    </div>
                </header>


                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                    <div className="mx-auto max-w-5xl space-y-5 p-4 sm:p-7">


                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className={`rounded-lg px-3 py-1.5 text-[11px] font-bold ${priorityStyles[complaint.priority] || priorityStyles.LOW}`}>
                                        {complaint.priority || "LOW"} PRIORITY
                                    </span>

                                    <span className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold ${statusStyles[complaint.status] || statusStyles.CLOSED}`}>
                                        {statusLabels[complaint.status] || complaint.status}
                                    </span>
                                </div>

                                <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                                    <ShieldCheck size={14} className="text-emerald-500" />
                                    Assigned case
                                </span>
                            </div>

                            <h3 className="mt-5 text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl">
                                {complaint.title}
                            </h3>

                            <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                                <Tag size={14} className="text-slate-400" />
                                {complaint.category || "Uncategorized"}
                            </div>

                            <div className="mt-5 border-t border-slate-100 pt-5">
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                                    Complaint description
                                </p>
                                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                                    {complaint.description || "No description provided."}
                                </p>
                            </div>
                        </section>


                        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                        <User size={18} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-slate-900">
                                            Customer information
                                        </h3>
                                        <p className="mt-0.5 text-[11px] text-slate-400">
                                            Customer linked to this complaint
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {customer ? (
                                <div className="p-5 sm:p-6">
                                    <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white">
                                            {initials(customer.name)}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-bold text-slate-900">
                                                {customer.name || "Customer"}
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                Registered customer
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 pt-5 sm:grid-cols-2">
                                        <div className="flex min-w-0 gap-3">
                                            <Mail size={17} className="mt-0.5 shrink-0 text-slate-400" />
                                            <div className="min-w-0">
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                                    Email address
                                                </p>
                                                <p className="mt-1 break-all text-sm font-medium text-slate-700">
                                                    {customer.email || "Not available"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex min-w-0 gap-3">
                                            <Phone size={17} className="mt-0.5 shrink-0 text-slate-400" />
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                                    Phone number
                                                </p>
                                                <p className="mt-1 text-sm font-medium text-slate-700">
                                                    {customer.phone || "Not available"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex min-w-0 gap-3 sm:col-span-2">
                                            <MapPin size={17} className="mt-0.5 shrink-0 text-slate-400" />
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                                    Address
                                                </p>
                                                <p className="mt-1 text-sm leading-6 text-slate-700">
                                                    {customer.address || "Not available"}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <p className="p-6 text-sm text-slate-500">
                                    Customer information is not available.
                                </p>
                            )}
                        </section>


                        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                                    <CheckCircle2 size={18} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900">
                                        Case status management
                                    </h3>
                                    <p className="mt-0.5 text-[11px] text-slate-400">
                                        Update the current complaint workflow stage
                                    </p>
                                </div>
                            </div>

                            <div className="p-5 sm:p-6">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                                    <div>
                                        <label
                                            htmlFor="complaint-status"
                                            className="mb-2 block text-xs font-semibold text-slate-600"
                                        >
                                            New complaint status
                                        </label>

                                        <div className="relative">
                                            <select
                                                id="complaint-status"
                                                value={status}
                                                onChange={(event) => {
                                                    setStatus(event.target.value);
                                                    setError("");
                                                    setSuccess("");
                                                }}
                                                disabled={saving || complaint.status === "CLOSED"}
                                                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {getStatusOptions().map((option) => (
                                                    <option key={option.value} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                        </div>
                                    </div>

                                    {complaint.status !== "CLOSED" && (
                                        <button
                                            type="button"
                                            onClick={handleStatusUpdate}
                                            disabled={saving || status === complaint.status}
                                            className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                                        >
                                            {saving ? (
                                                <Loader2 size={16} className="animate-spin" />
                                            ) : (
                                                <Save size={16} />
                                            )}
                                            {saving ? "Saving changes..." : "Update status"}
                                        </button>
                                    )}
                                </div>

                                {complaint.status === "CLOSED" && (
                                    <p className="mt-3 text-xs text-slate-500">
                                        This complaint is closed and cannot be updated further.
                                    </p>
                                )}

                                {error && (
                                    <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                                        {typeof error === "string" ? error : "Unable to update complaint status."}
                                    </div>
                                )}

                                {success && (
                                    <div role="status" className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700">
                                        {success}
                                    </div>
                                )}
                            </div>
                        </section>


                        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                    <MessageSquare size={18} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900">
                                        Notes & activity history
                                    </h3>
                                    <p className="mt-0.5 text-[11px] text-slate-400">
                                        Internal updates and case progress
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-6 p-5 sm:p-6">
                                <div>
                                    <div className="mb-4 flex items-center gap-2">
                                        <MessageSquare size={15} className="text-blue-600" />
                                        <h4 className="text-xs font-bold text-slate-800">
                                            Add an internal note
                                        </h4>
                                    </div>

                                    <ComplaintNotes
                                        complaintId={complaint.id}
                                        onActivityAdded={() =>
                                            setActivityRefreshKey((previous) => previous + 1)
                                        }
                                    />
                                </div>

                                <div className="border-t border-slate-100 pt-5">
                                    <div className="mb-4 flex items-center gap-2">
                                        <Clock size={15} className="text-blue-600" />
                                        <h4 className="text-xs font-bold text-slate-800">
                                            Complaint activity timeline
                                        </h4>
                                    </div>

                                    <ComplaintTimeline
                                        complaintId={complaint.id}
                                        refreshKey={activityRefreshKey}
                                    />
                                </div>
                            </div>
                        </section>

                    </div>
                </div>


                <footer className="flex shrink-0 items-center justify-between border-t border-slate-200 bg-white px-5 py-3.5 sm:px-7">
                    <p className="hidden items-center gap-2 text-[10px] font-medium text-slate-400 sm:flex">
                        <ShieldCheck size={14} className="text-emerald-500" />
                        ComplaintCare secure workspace
                    </p>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="ml-auto rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50"
                    >
                        Close case details
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default ComplaintDetails;
