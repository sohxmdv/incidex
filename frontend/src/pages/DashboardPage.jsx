import { AlertCircle, Flame, Clock, ShieldCheck } from "lucide-react";
import PageHeader from "../components/shared/PageHeader";
import KpiCard from "../features/dashboard/components/KpiCard";
import IncidentListWidget from "../features/dashboard/components/IncidentListWidget";
import ActivityFeed from "../features/dashboard/components/ActivityFeed";

// Placeholder data only — no API calls, no business logic.
// This will be replaced by real data-fetching hooks (e.g. useDashboardSummary)
// once the Incidents feature and API layer are implemented.

const PLACEHOLDER_KPIS = [
    { label: "Open Incidents", value: 24, icon: AlertCircle },
    { label: "Critical Open", value: 3, icon: Flame, tone: "critical" },
    { label: "Avg. Time to Acknowledge", value: "8m", icon: Clock },
    { label: "SLA Compliance", value: "96%", icon: ShieldCheck },
];

const PLACEHOLDER_ASSIGNED = [
    { id: "INC-4471", title: "Payment gateway timeout on checkout", priority: "critical", age: "2h" },
    { id: "INC-4468", title: "Elevated error rate on auth service", priority: "high", age: "5h" },
    { id: "INC-4460", title: "Slow response times on search API", priority: "medium", age: "1d" },
    { id: "INC-4452", title: "Broken link on billing settings page", priority: "low", age: "2d" },
];

const PLACEHOLDER_ACTIVITY = [
    { id: "1", actor: "Sarah Chen", action: "resolved", target: "INC-4459", time: "12m ago" },
    { id: "2", actor: "Marcus Lee", action: "assigned", target: "INC-4471", time: "38m ago" },
    { id: "3", actor: "Priya Nair", action: "commented on", target: "INC-4468", time: "1h ago" },
    { id: "4", actor: "David Kim", action: "escalated", target: "INC-4460", time: "3h ago" },
    { id: "5", actor: "Sarah Chen", action: "reopened", target: "INC-4441", time: "5h ago" },
];

function DashboardPage() {
    return (
        <div className="flex flex-col h-full">
            <PageHeader
                title="Dashboard"
                subtitle="An overview of what needs your attention."
            />

            <div className="flex-1 overflow-y-auto px-6 py-6">
                {/* KPI strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
                    {PLACEHOLDER_KPIS.map((kpi) => (
                        <KpiCard
                            key={kpi.label}
                            label={kpi.label}
                            value={kpi.value}
                            icon={kpi.icon}
                            tone={kpi.tone}
                        />
                    ))}
                </div>

                {/* Priority widget + activity feed */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                    <div className="xl:col-span-2">
                        <IncidentListWidget
                            title="Assigned to Me"
                            items={PLACEHOLDER_ASSIGNED}
                        />
                    </div>

                    <div className="xl:col-span-1">
                        <ActivityFeed items={PLACEHOLDER_ACTIVITY} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardPage;