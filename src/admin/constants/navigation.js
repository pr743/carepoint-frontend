import {
    LayoutDashboard,
    ClipboardList,
    Users,
    Headset,
    UserRoundCog,
    ArrowLeftRight,
    Activity,
    Bell,
    ChartNoAxesCombined,
    Settings,
} from "lucide-react";

export const SECTIONS = {
    OVERVIEW: "overview",
    COMPLAINTS: "complaints",
    CUSTOMERS: "customers",
    STAFF: "staff",
    ASSIGNMENT: "assignment",
    MONITORING: "monitoring",
    TIMELINE: "timeline",
    NOTIFICATIONS: "notifications",
    REPORTS: "reports",
    SETTINGS: "settings",


};

export const DEFAULT_SECTION = SECTIONS.OVERVIEW;

export const NAV_GROUPS = [
    { id: "workspace", label: "Workspace" },
    { id: "operations", label: "Operations" },
    { id: "insights", label: "Insights" },
    { id: "system", label: "System" },
];


export const NAV_ITEMS = [
    { id: SECTIONS.OVERVIEW, group: "workspace", label: "Overview", icon: LayoutDashboard, title: "Dashboard overview", subtitle: "Your complete view of customer support operations." },
    { id: SECTIONS.COMPLAINTS, group: "workspace", label: "All Complaints", icon: ClipboardList, title: "All complaints", subtitle: "Review and manage every customer complaint." },
    { id: SECTIONS.CUSTOMERS, group: "workspace", label: "Customers", icon: Users, title: "Customers", subtitle: "Customer profiles and complaint history." },
    { id: SECTIONS.STAFF, group: "workspace", label: "Support Staff", icon: Headset, title: "Support staff", subtitle: "Manage your support team and workload." },
    { id: SECTIONS.ASSIGNMENT, group: "operations", label: "Assignment", icon: UserRoundCog, title: "Complaint assignment", subtitle: "Distribute complaints across your support team." },
    { id: SECTIONS.MONITORING, group: "operations", label: "Status Monitoring", icon: ArrowLeftRight, title: "Status monitoring", subtitle: "Track complaint progress and resolution." },
    { id: SECTIONS.TIMELINE, group: "operations", label: "Activity Timeline", icon: Activity, title: "Activity timeline", subtitle: "A record of important actions across your workspace." },
    { id: SECTIONS.NOTIFICATIONS, group: "insights", label: "Notifications", icon: Bell, title: "Notifications", subtitle: "Important updates from your support operations." },
    { id: SECTIONS.REPORTS, group: "insights", label: "Reports & Analytics", icon: ChartNoAxesCombined, title: "Reports & analytics", subtitle: "Measure complaint trends and team performance." },
    { id: SECTIONS.SETTINGS, group: "system", label: "Admin Settings", icon: Settings, title: "Admin settings", subtitle: "Configure your ComplaintCare workspace." },
];

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

// Pre-grouped for the sidebar: [{ id, label, items: [...] }]
export const NAV_TREE = NAV_GROUPS.map((group) => ({
    ...group,
    items: NAV_ITEMS.filter((item) => item.group === group.id),
}));