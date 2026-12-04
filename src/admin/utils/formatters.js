import { STATUS_LABEL } from "../constants/complaint";

// "Administrator" -> "AD", "Priya Patel" -> "PP"
export const getInitials = (name = "") => {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "?";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
};

export const shortId = (id) => String(id ?? "").slice(-6).toUpperCase();

export const formatStatus = (status) =>
    STATUS_LABEL[status] || status || "Unknown";

export const formatPriority = (priority) =>
    priority
        ? priority.charAt(0) + priority.slice(1).toLowerCase()
        : "Unknown";

export const formatLabel = (value = "") =>
    String(value)
        .toLowerCase()
        .replaceAll("_", " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

export const timeAgo = (value) => {
    if (!value) return "Date unavailable";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Date unavailable";

    const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));

    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;

    return date.toLocaleDateString();
};