import { STATUS } from "../constants/complaint";

// API fields such as `customer` / `assigned_to` can be an id or a nested object.
export const getRefId = (value) =>
    value && typeof value === "object" ? value.id : value;

export const isResolved = (complaint) =>
    complaint.status === STATUS.RESOLVED || complaint.status === STATUS.CLOSED;

export const getStatusCounts = (complaints) => ({
    total: complaints.length,
    open: complaints.filter((c) => c.status === STATUS.OPEN).length,
    inProgress: complaints.filter((c) => c.status === STATUS.IN_PROGRESS).length,
    resolved: complaints.filter(isResolved).length,
    unassigned: complaints.filter((c) => !c.assigned_to).length,
});

export const getResolutionRate = ({ total, resolved }) =>
    total ? ((resolved / total) * 100).toFixed(1) : "0.0";

// -> [{ id, count }] sorted by most complaints first
export const getAssignmentCounts = (complaints) => {
    const counts = new Map();

    complaints.forEach((complaint) => {
        if (!complaint.assigned_to) return;
        const id = String(getRefId(complaint.assigned_to));
        counts.set(id, (counts.get(id) || 0) + 1);
    });

    return [...counts.entries()]
        .map(([id, count]) => ({ id, count }))
        .sort((a, b) => b.count - a.count);
};

// Monday-to-Sunday bars for the current week.
export const getWeeklyBars = (complaints, now = new Date()) => {
    const monday = new Date(now);
    monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    monday.setHours(0, 0, 0, 0);

    return Array.from({ length: 7 }, (_, index) => {
        const start = new Date(monday);
        start.setDate(monday.getDate() + index);

        const end = new Date(start);
        end.setDate(start.getDate() + 1);

        const value = complaints.filter((complaint) => {
            const created = new Date(complaint.created_at);
            return created >= start && created < end;
        }).length;

        return {
            day: start.toLocaleDateString("en-US", { weekday: "short" }),
            value,
        };
    });
};

export const getNewest = (items, limit) =>
    [...items]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, limit);