import { AlertCircle } from "lucide-react";
import PageHeader from "../components/shared/PageHeader";
import EmptyState from "../components/shared/EmptyState";

function IncidentsPage() {
    return (
        <div className="flex flex-col h-full">
            <PageHeader
                title="Incidents"
                subtitle="Track, prioritize, and resolve incidents across your organization."
            />

            <div className="flex-1 overflow-y-auto">
                <EmptyState
                    icon={AlertCircle}
                    title="No incidents to show yet"
                    description="Incident data will appear here once it's connected."
                />
            </div>
        </div>
    );
}

export default IncidentsPage;