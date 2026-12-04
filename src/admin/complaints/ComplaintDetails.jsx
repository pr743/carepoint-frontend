
import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ComplaintDetails({
    complaint,
    staff = [],
    onClose,
}) {
    const [activities, setActivities] = useState([]);
    const [notes, setNotes] = useState([]);
    const [newNote, setNewNote] = useState("");
    const [loading, setLoading] = useState(true);
    const [savingNote, setSavingNote] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        loadDetails();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [complaint?.id]);

    const loadDetails = async () => {
        if (!complaint?.id) return;

        try {
            setLoading(true);
            setError("");

            const [activityResponse, noteResponse] = await Promise.all([
                api.get("complaint-activities/", {
                    params: { complaint: complaint.id },
                }),
                api.get(`complaint-notes/?complaint=${complaint.id}`),
            ]);

            const activityData = activityResponse.data;
            const noteData = noteResponse.data;

            setActivities(
                Array.isArray(activityData)
                    ? activityData
                    : activityData.results || []
            );

            setNotes(
                Array.isArray(noteData)
                    ? noteData
                    : noteData.results || []
            );
        } catch (err) {
            console.error("Complaint details error:", err);
            setError(
                err.response?.data?.detail ||
                "Unable to load complaint history and notes."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleAddNote = async (event) => {
        event.preventDefault();

        if (!newNote.trim()) return;

        try {
            setSavingNote(true);
            setError("");

            await api.post("complaint-notes/", {
                complaint: complaint.id,
                note: newNote.trim(),
            });

            setNewNote("");
            await loadDetails();
        } catch (err) {
            console.error("Add note error:", err);
            setError(
                err.response?.data?.detail ||
                "Unable to add the internal note."
            );
        } finally {
            setSavingNote(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    const assignedStaff = staff.find(
        (member) => member.user === complaint.assigned_to
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-slate-950/50 p-3 sm:p-6">

            <div className="flex max-h-[92vh] w-full min-w-0 max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">


                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-200 px-4 py-5 sm:px-6">
                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                            Complaint Details
                        </p>

                        <h2 className="mt-1 break-words text-xl font-bold text-gray-900">
                            {complaint.title}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="shrink-0 rounded-lg px-3 py-2 text-xl text-gray-500 hover:bg-gray-100"
                        aria-label="Close complaint details"
                    >
                        ×
                    </button>
                </div>


                <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain p-4 sm:p-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                    {error && (
                        <div className="mb-5 break-words rounded-lg bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}


                    <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                        <InfoCard
                            label="Status"
                            value={complaint.status?.replace("_", " ")}
                        />

                        <InfoCard
                            label="Priority"
                            value={complaint.priority}
                        />

                        <InfoCard
                            label="Category"
                            value={complaint.category}
                        />

                        <InfoCard
                            label="Assigned Staff"
                            value={assignedStaff?.username || "Unassigned"}
                        />

                        <InfoCard
                            label="Created At"
                            value={formatDate(complaint.created_at)}
                        />

                        <InfoCard
                            label="Last Updated"
                            value={formatDate(complaint.updated_at)}
                        />
                    </div>


                    <section className="mt-7 min-w-0">
                        <h3 className="font-semibold text-gray-900">
                            Complaint Description
                        </h3>

                        <div className="mt-3 break-words rounded-xl bg-gray-50 p-4 text-sm leading-7 text-gray-700">
                            {complaint.description || "No description provided."}
                        </div>
                    </section>


                    <section className="mt-8 min-w-0">
                        <h3 className="font-semibold text-gray-900">
                            Activity History
                        </h3>

                        {loading ? (
                            <p className="mt-4 text-sm text-gray-500">
                                Loading activity history...
                            </p>
                        ) : activities.length === 0 ? (
                            <p className="mt-4 text-sm text-gray-500">
                                No activity recorded yet.
                            </p>
                        ) : (
                            <div className="mt-4 space-y-4">
                                {activities.map((activity) => (
                                    <div
                                        key={activity.id}
                                        className="min-w-0 border-l-2 border-indigo-200 pl-4"
                                    >
                                        <p className="break-words text-sm font-medium text-gray-900">
                                            {activity.description || activity.activity_type}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {formatDate(activity.created_at)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>


                    <section className="mt-8 min-w-0">
                        <h3 className="font-semibold text-gray-900">
                            Internal Staff Notes
                        </h3>

                        <form onSubmit={handleAddNote} className="mt-4">
                            <textarea
                                value={newNote}
                                onChange={(event) =>
                                    setNewNote(event.target.value)
                                }
                                placeholder="Write an internal investigation note..."
                                rows={3}
                                className="w-full min-w-0 resize-y rounded-xl border border-gray-300 p-3 text-sm outline-none focus:border-indigo-500"
                            />

                            <button
                                type="submit"
                                disabled={!newNote.trim() || savingNote}
                                className="mt-3 rounded-lg bg-[#152944] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {savingNote ? "Saving..." : "Add Internal Note"}
                            </button>
                        </form>

                        <div className="mt-5 space-y-3">
                            {notes.map((note) => (
                                <div
                                    key={note.id}
                                    className="min-w-0 overflow-hidden rounded-xl border border-gray-200 p-4"
                                >
                                    <p className="break-words text-sm text-gray-700">
                                        {note.note}
                                    </p>

                                    <p className="mt-2 text-xs text-gray-400">
                                        {formatDate(note.created_at)}
                                    </p>
                                </div>
                            ))}

                            {!loading && notes.length === 0 && (
                                <p className="text-sm text-gray-500">
                                    No internal notes yet.
                                </p>
                            )}
                        </div>
                    </section>
                </div>


                <div className="flex shrink-0 justify-end border-t border-gray-200 px-4 py-4 sm:px-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

function InfoCard({ label, value }) {
    return (
        <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 p-4">
            <p className="text-xs font-medium text-gray-500">
                {label}
            </p>

            <p className="mt-2 break-words text-sm font-semibold text-gray-900">
                {value || "—"}
            </p>
        </div>
    );
}
