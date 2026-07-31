import { useNavigate, useParams } from "react-router-dom";
import IncidentHeader from "../features/incidents/components/IncidentHeader";
import IncidentMetaCard from "../features/incidents/components/IncidentMetaCard";
import IncidentTimeline from "../features/incidents/components/IncidentTimeline";
import CommentsSection from "../features/incidents/components/CommentsSection";
import { useIncidentDetails } from "../features/incidents/hooks/useIncidentDetails";

function IncidentDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const {
        incident,
        comments,
        isLoading,
        isError,
        addComment,
        isAddingComment,
    } = useIncidentDetails(id);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <p className="text-sm text-neutral-500">Loading incident…</p>
            </div>
        );
    }

    if (isError || !incident) {
        return (
            <div className="flex items-center justify-center h-full">
                <p className="text-sm text-neutral-500">
                    Incident not found or you don't have access.
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            <IncidentHeader
                id={incident._id}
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

                        {/* Timeline is not wireable yet - no Audit Log model exists
                            on the backend. Shown as an honest "not available" state,
                            consistent with the Dashboard's Activity Feed treatment. */}
                        <IncidentTimeline
                            items={[]}
                            emptyLabel="Activity timeline is not available yet"
                        />

                        <CommentsSection
                            comments={comments}
                            onSubmit={addComment}
                            isSubmitting={isAddingComment}
                        />
                    </div>

                    {/* Side column */}
                    <div className="xl:col-span-1">
                        <IncidentMetaCard
                            reporter={
                                incident.reporter
                                    ? `${incident.reporter.firstName} ${incident.reporter.lastName}`
                                    : "Unknown"
                            }
                            assignee={
                                incident.assignee
                                    ? `${incident.assignee.firstName} ${incident.assignee.lastName}`
                                    : null
                            }
                            team={incident.team?.name ?? "—"}
                            createdAt={new Date(incident.createdAt).toLocaleString()}
                            updatedAt={new Date(incident.updatedAt).toLocaleString()}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IncidentDetailsPage;