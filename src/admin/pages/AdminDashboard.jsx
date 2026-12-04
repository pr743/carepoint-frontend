
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import AdminFooter from "../components/layout/AdminFooter";
import PageHeader from "../components/layout/PageHeader";
import Topbar from "../components/layout/Topbar";
import Overview from "../components/overview/Overview";
import ComplaintsPage from "./ComplaintsPage";
import SectionPlaceholder from "../components/SectionPlaceholder";
import Sidebar from "../components/Sidebar/Sidebar";
import { ErrorMessage, LoadingMessage } from "../components/StatusMessage";

import { DEFAULT_ADMIN, LOGIN_PATH, SESSION_KEYS } from "../constants/admin";

import {
    DEFAULT_SECTION,
    NAV_ITEMS,
    SECTION_IDS,
    SECTIONS,
} from "../constants/navigation";

import useAdminData from "../hooks/useAdminData";
import useSectionRoute from "../hooks/useSectionRoute";

import CustomersPage from "./CustomersPage";
import StaffPage from "./StaffPage";
import AssignmentsPage from "./AssignmentsPage";
import ReportsPage from "./ReportsPage";
import TimelinePage from "./TimelinePage";
import NotificationsPage from "./NotificationsPage";
import AnalyticsPage from "./AnalyticsPage";
import SettingsPage from "./SettingsPage";

export default function AdminDashboard({ user: userProp }) {
    const user = userProp ?? DEFAULT_ADMIN;
    const navigate = useNavigate();

    const [section, goTo] = useSectionRoute(
        SECTION_IDS,
        DEFAULT_SECTION
    );

    const [mobileOpen, setMobileOpen] = useState(false);

    const {
        complaints,
        customers,
        activities,
        loading,
        error,
        refetch,
    } = useAdminData();

    const activeItem = NAV_ITEMS.find(
        (item) => item.id === section
    );

    const closeMobile = useCallback(() => {
        setMobileOpen(false);
    }, []);

    const handleLogout = () => {
        SESSION_KEYS.forEach((key) =>
            localStorage.removeItem(key)
        );

        navigate(LOGIN_PATH, { replace: true });
    };

    const renderOverview = () => {
        if (loading) {
            return (
                <LoadingMessage>
                    Loading dashboard records...
                </LoadingMessage>
            );
        }

        if (error) {
            return (
                <ErrorMessage
                    message={error}
                    onRetry={refetch}
                />
            );
        }

        return (
            <Overview
                complaints={complaints}
                customers={customers}
                activities={activities}
                onNavigate={goTo}
            />
        );
    };

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-[#f4f6fa]">
            <Sidebar
                user={user}
                activeSection={section}
                mobileOpen={mobileOpen}
                onNavigate={goTo}
                onLogout={handleLogout}
                onCloseMobile={closeMobile}
            />

            <div className="min-h-screen w-full min-w-0 md:pl-[264px]">
                <Topbar
                    title={activeItem?.title}
                    user={user}
                    onOpenMobile={() => setMobileOpen(true)}
                    onNavigate={goTo}
                />

                <main className="mx-auto w-full min-w-0 max-w-[1900px] p-4 sm:p-6 md:px-9 md:py-8">
                    <PageHeader
                        sectionId={section}
                        title={activeItem?.title}
                        subtitle={activeItem?.subtitle}
                        action={
                            section === SECTIONS.COMPLAINTS && (
                                <button
                                    type="button"
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#152944] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800"
                                >
                                    <Plus size={16} />
                                    New complaint
                                </button>
                            )
                        }
                    />

                    {section === SECTIONS.OVERVIEW ? (
                        renderOverview()
                    ) : section === SECTIONS.COMPLAINTS ? (
                        <ComplaintsPage />
                    ) : section === SECTIONS.CUSTOMERS ? (
                        <CustomersPage />
                    ) : section === SECTIONS.STAFF ? (
                        <StaffPage />
                    ) : section === SECTIONS.ASSIGNMENT ? (
                        <AssignmentsPage />
                    ) : section === SECTIONS.MONITORING ? (
                        <ReportsPage />
                    ) : section === SECTIONS.TIMELINE ? (
                        <TimelinePage />
                    ) : section === SECTIONS.NOTIFICATIONS ? (
                        <NotificationsPage />
                    ) : section === SECTIONS.REPORTS ? (
                        <AnalyticsPage />
                    ) : section === SECTIONS.SETTINGS ? (
                        <SettingsPage />
                    ) : (
                        <SectionPlaceholder
                            sectionId={section}
                            onBack={() =>
                                goTo(SECTIONS.OVERVIEW)
                            }
                        />
                    )}

                    <AdminFooter />
                </main>
            </div>
        </div>
    );
}
