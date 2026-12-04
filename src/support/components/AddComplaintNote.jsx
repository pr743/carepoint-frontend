
import { useEffect, useState } from "react";
import {
    MessageSquare,
    Send,
    Clock3,
    UserRound,
    Loader2,
    AlertCircle,
    CheckCircle2,
    NotebookPen,
    ShieldCheck,
    FileText,
} from "lucide-react";

import api from "../../services/api";

const ComplaintNotes = ({ complaintId, onActivityAdded }) => {
    const [notes, setNotes] = useState([]);
    const [note, setNote] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchNotes = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("complaint-notes/");

            const data = Array.isArray(response.data)
                ? response.data
                : response.data.results || [];

            const filteredNotes = data
                .filter(
                    (item) =>
                        String(item.complaint) === String(complaintId)
                )
                .sort(
                    (a, b) =>
                        new Date(b.created_at) -
                        new Date(a.created_at)
                );

            setNotes(filteredNotes);
        } catch {
            setError("Unable to load complaint notes.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (complaintId) {
            fetchNotes();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [complaintId]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!note.trim()) {
            setError("Please enter an investigation note.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const response = await api.post("complaint-notes/", {
                complaint: complaintId,
                note: note.trim(),
            });

            setNotes((previous) => [
                response.data,
                ...previous,
            ]);

            setNote("");


            onActivityAdded?.();

            setSuccess("Investigation note added successfully.");
        } catch (error) {
            setError(
                error.response?.data?.detail ||
                "Unable to add note. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const formatDate = (dateValue) => {
        if (!dateValue) return "—";

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <section className="mt-7 space-y-5">

            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-indigo-100 p-3">
                        <NotebookPen className="h-5 w-5 text-indigo-700" />
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-slate-900">
                            Investigation Notes
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                            Internal updates and complaint investigation records
                        </p>
                    </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
                    <FileText className="h-3.5 w-3.5" />
                    {notes.length} {notes.length === 1 ? "Note" : "Notes"}
                </span>
            </div>


            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 bg-slate-50/80 px-5 py-4">
                    <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-blue-600" />
                        <h4 className="text-sm font-bold text-slate-800">
                            Add investigation update
                        </h4>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                        Record findings, actions taken, or follow-up requirements.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-5">
                    <label
                        htmlFor="complaint-investigation-note"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500"
                    >
                        Note description
                    </label>

                    <textarea
                        id="complaint-investigation-note"
                        value={note}
                        onChange={(event) => {
                            setNote(event.target.value);
                            if (error) setError("");
                            if (success) setSuccess("");
                        }}
                        placeholder="Describe the investigation progress, customer communication, findings, or next steps..."
                        rows={4}
                        disabled={saving}
                        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                    />

                    <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <ShieldCheck className="h-4 w-4" />
                            Internal support record
                        </div>

                        <button
                            type="submit"
                            disabled={saving || !note.trim()}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-sm"
                        >
                            {saving ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Send className="h-4 w-4" />
                            )}

                            {saving ? "Saving note..." : "Add investigation note"}
                        </button>
                    </div>

                    {error && (
                        <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                            <p>{error}</p>
                        </div>
                    )}

                    {success && (
                        <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                            <p>{success}</p>
                        </div>
                    )}
                </form>
            </div>


            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                    <div>
                        <h4 className="text-sm font-bold text-slate-900">
                            Previous investigation notes
                        </h4>
                        <p className="mt-1 text-xs text-slate-500">
                            Historical records for this complaint
                        </p>
                    </div>

                    <MessageSquare className="h-5 w-5 text-slate-400" />
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-12">
                        <Loader2 className="h-7 w-7 animate-spin text-blue-600" />
                        <p className="mt-3 text-sm text-slate-500">
                            Loading investigation records...
                        </p>
                    </div>
                ) : notes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
                        <div className="rounded-2xl bg-slate-100 p-4">
                            <NotebookPen className="h-7 w-7 text-slate-400" />
                        </div>

                        <h4 className="mt-4 text-sm font-bold text-slate-800">
                            No investigation notes yet
                        </h4>

                        <p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">
                            Add the first investigation update using the note
                            composer above. Your records will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {notes.map((item, index) => (
                            <article
                                key={item.id}
                                className="relative px-5 py-5 transition hover:bg-slate-50/70"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                                        <UserRound className="h-5 w-5" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="text-sm font-bold text-slate-800">
                                                {item.staff || "Support Staff"}
                                            </p>

                                            {index === 0 && (
                                                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                                                    Latest
                                                </span>
                                            )}
                                        </div>

                                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                                            <Clock3 className="h-3.5 w-3.5" />
                                            {formatDate(item.created_at)}
                                        </p>

                                        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                                            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                                                {item.note}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ComplaintNotes;
