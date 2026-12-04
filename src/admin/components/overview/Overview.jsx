
import { useMemo } from "react";

import {
    RECENT_ACTIVITIES_LIMIT,
    RECENT_COMPLAINTS_LIMIT,
} from "../../constants/complaint";

import { SECTIONS } from "../../constants/navigation";



import {
    getAssignmentCounts,
    getNewest,
    getResolutionRate,
    getStatusCounts,
    getWeeklyBars,
} from "../../utils/complaintStats";

import AlertCards from "./AlertCards";
import AssignmentPanel from "./AssignmentPanel";
import ActivityPanel from "./ActivityPanel";
import MetricsSection from "./MetricsSection";
import OverviewHero from "./OverviewHero";
import RecentComplaintsTable from "./RecentComplaintsTable";
import StatusDistribution from "./StatusDistribution";
import WeeklyChart from "./WeeklyChart";



const Overview = ({
    complaints = [],
    customers = [],
    activities = [],
    onNavigate,
}) => {
    const counts = useMemo(
        () => getStatusCounts(complaints),
        [complaints]
    );

    const resolutionRate = getResolutionRate(counts);

    const assignments = useMemo(
        () => getAssignmentCounts(complaints),
        [complaints]
    );

    const weeklyBars = useMemo(
        () => getWeeklyBars(complaints),
        [complaints]
    );

    const recentComplaints = useMemo(
        () => getNewest(complaints, RECENT_COMPLAINTS_LIMIT),
        [complaints]
    );

    const recentActivities = useMemo(
        () => getNewest(activities, RECENT_ACTIVITIES_LIMIT),
        [activities]
    );

    const customerById = useMemo(
        () =>
            new Map(
                customers.map((customer) => [
                    String(customer.id),
                    customer,
                ])
            ),
        [customers]
    );

    const goToComplaints = () => {
        if (onNavigate) {
            onNavigate(SECTIONS.COMPLAINTS);
        }
    };

    return (
        <div className="space-y-7">

            <OverviewHero
                resolutionRate={resolutionRate}
                assignedAccounts={assignments.length}
                onNavigate={onNavigate}
            />

            <MetricsSection counts={counts} />

            <section className="grid grid-cols-1 gap-5 2xl:grid-cols-[1.15fr_0.85fr]">
                <WeeklyChart bars={weeklyBars} />

                <StatusDistribution counts={counts} />
            </section>

            <RecentComplaintsTable
                rows={recentComplaints}
                totalCount={counts.total}
                customerById={customerById}
                onViewAll={goToComplaints}
            />

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

                <AssignmentPanel
                    assignments={assignments}
                    totalComplaints={counts.total}
                    unassigned={counts.unassigned}
                />

                <ActivityPanel
                    activities={recentActivities}
                />

            </section>

            <AlertCards
                unassigned={counts.unassigned}
                customerCount={customers.length}
            />

        </div>
    );
};

export default Overview;
