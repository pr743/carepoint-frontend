export const STATUS = {
    OPEN: "OPEN",
    IN_PROGRESS: "IN_PROGRESS",
    RESOLVED: "RESOLVED",
    CLOSED: "CLOSED",
};

export const PRIORITY = {
    CRITICAL: "CRITICAL",
    HIGH: "HIGH",
    MEDIUM: "MEDIUM",
    LOW: "LOW",
};

export const ACTIVITY_TYPE = {
    CREATED: "CREATED",
    ASSIGNED: "ASSIGNED",
    STATUS_CHANGED: "STATUS_CHANGED",
};

export const STATUS_LABEL = {
    [STATUS.OPEN]: "Open",
    [STATUS.IN_PROGRESS]: "In progress",
    [STATUS.RESOLVED]: "Resolved",
    [STATUS.CLOSED]: "Closed",
};

export const RECENT_COMPLAINTS_LIMIT = 5;
export const RECENT_ACTIVITIES_LIMIT = 5;

export const ACTIVITIES_ENDPOINT = "complaint-activities/";