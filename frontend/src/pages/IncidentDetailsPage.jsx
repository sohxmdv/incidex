import { useNavigate, useParams } from "react-router-dom";
import IncidentHeader from "../features/incidents/components/IncidentHeader";
import IncidentMetaCard from "../features/incidents/components/IncidentMetaCard";
import IncidentTimeline from "../features/incidents/components/IncidentTimeline";
import CommentsSection from "../features/incidents/components/CommentsSection";

// Placeholder data only — no API calls, no business logic.
// Will be replaced by a real data-fetching hook (e.g. useIncidentById(id))
// once the API layer is implemented per Frontend Architecture §7.

const PLACEHOLDER_INCIDENT = {
    id: "INC-4471",
    title: "Payment gateway timeout on checkout",
    status: "in_progress",
    priority: "critical",
    description:
        "Customers are experiencing intermittent timeouts when completing checkout through the primary payment gateway. Initial reports began around 14:20 UTC, correlating with a spike in gateway response latency. Impact appears concentrated on card payments; wallet-based payments are unaffected so far.",
    reporter: "Alex Johnson",
    assignee: "Sarah Chen",
    team: "Payments",
    createdAt: "Jul 15, 2026, 2:24 PM",
    updatedAt: "Jul 15, 2026, 4:10 PM",
};

const PLACEHOLDER_TIMELINE = [
    { id: "t1", actor: "Alex Johnson", action: "created this incident", detail: null, time: "2h ago" },
    { id: "t2", actor: "Sarah Chen", action: "acknowledged the incident", detail: null, time: "1h 45m ago" },
    { id: "t3", actor: "Sarah Chen", action: "changed status to", detail: "In Progress", time: "1h 40m ago" },
    { id: "t4", actor: "Sarah Chen", action: "changed priority to", detail: "Critical", time: "1h 20m ago" },
    { id: "t5", actor: "Marcus Lee", action: "was added as a watcher", detail: null, time: "45m ago" },
];

const PLACEHOLDER_COMMENTS = [
    {
        id: "c1",
        author: "Sarah Chen",
        time: "1h 30m ago",
        content:
            "Looking into the gateway logs now. Seeing elevated latency on the /charge endpoint starting ~14:20 UTC.",
    },
    {
        id: "c2",
        author: "Marcus Lee",
        time: "40m ago",
        content:
            "Confirmed with the infra team — there's a partial outage on the upstream provider's side. They've acknowledged and are investigating.",
    },
];

function IncidentDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    // In this placeholder-only build, we always render the same mock incident
    // regardless of the route param, since no data layer exists yet.
    const incident = { ...PLACEHOLDER_INCIDENT, id: id ?? PLACEHOLDER_INCIDENT.id };

    return (
        <div className="flex flex-col h-full">
            <IncidentHeader
                id={incident.id}
                title={incident.title}
                status={incident.status}
                priority={incident.priority}
                onBack={() => navigate("/incidents")}
            />

            <div className="flex-1 overflow-y-auto px-6 py-6">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    {/* Main column */}
                    <div className="xl:col-span-2 flex flex-col gap-6">
                        <div className="rounded-md border border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-5 py-4">
                            <h2 className="text-sm font-semibold text-neutral-800 dark:text-neutral-50 mb-2">
                                Description
                            </h2>
                            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                                {incident.description}
                            </p>
                        </div>

                        <IncidentTimeline items={PLACEHOLDER_TIMELINE} />

                        <CommentsSection comments={PLACEHOLDER_COMMENTS} />
                    </div>

                    {/* Side column */}
                    <div className="xl:col-span-1">
                        <IncidentMetaCard
                            reporter={incident.reporter}
                            assignee={incident.assignee}
                            team={incident.team}
                            createdAt={incident.createdAt}
                            updatedAt={incident.updatedAt}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IncidentDetailsPage;