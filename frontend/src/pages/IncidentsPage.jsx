import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import PageHeader from "../components/shared/PageHeader";
import IncidentFilterBar from "../features/incidents/components/IncidentFilterBar";
import IncidentTable from "../features/incidents/components/IncidentTable";
import Pagination from "../components/ui/Pagination";
import {
    PLACEHOLDER_INCIDENTS,
    STATUS_OPTIONS,
    PRIORITY_OPTIONS,
} from "../features/incidents/constants";

// UI-only local state for search/filter/pagination — this is presentational
// filtering over placeholder data, not real query logic. Once the API layer
// exists (Frontend Architecture §7/10), this will be replaced by URL-state
// params feeding a TanStack Query hook (e.g. useIncidents(filters)).

const PAGE_SIZE = 10;

function IncidentsPage() {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const navigate = useNavigate();

    const filteredIncidents = useMemo(() => {
        return PLACEHOLDER_INCIDENTS.filter((incident) => {
            const matchesSearch =
                search.trim() === "" ||
                incident.id.toLowerCase().includes(search.toLowerCase()) ||
                incident.title.toLowerCase().includes(search.toLowerCase()) ||
                (incident.assignee ?? "").toLowerCase().includes(search.toLowerCase());

            const matchesStatus = status === "" || incident.status === status;
            const matchesPriority = priority === "" || incident.priority === priority;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [search, status, priority]);

    const totalPages = Math.max(1, Math.ceil(filteredIncidents.length / PAGE_SIZE));
    const paginatedIncidents = filteredIncidents.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    const handleFilterChange = (setter) => (value) => {
        setter(value);
        setCurrentPage(1); // reset to first page whenever filters change
    };

    return (
        <div className="flex flex-col h-full">
            <PageHeader
                title="Incidents"
                subtitle="Track, prioritize, and resolve incidents across your organization."
                actions={
                    <button
                        type="button"
                        onClick={() => navigate("/incidents/new")}
                        className={[
                            "inline-flex items-center gap-1.5 h-8 rounded-[4px] px-3.5",
                            "text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700",
                            "transition-colors duration-150",
                            "outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900",
                        ].join(" ")}
                    >
                        <Plus size={14} strokeWidth={1.5} aria-hidden="true" />
                        New Incident
                    </button>
                }
            />

            <div className="flex-1 overflow-y-auto">
                <div className="border-b border-neutral-100 dark:border-neutral-800">
                    <IncidentFilterBar
                        search={search}
                        onSearchChange={handleFilterChange(setSearch)}
                        status={status}
                        onStatusChange={handleFilterChange(setStatus)}
                        priority={priority}
                        onPriorityChange={handleFilterChange(setPriority)}
                        statusOptions={STATUS_OPTIONS}
                        priorityOptions={PRIORITY_OPTIONS}
                    />
                </div>

                <IncidentTable
                    incidents={paginatedIncidents}
                    onRowClick={(incident) => navigate(`/incidents/${incident.id}`)}
                />

                {filteredIncidents.length > 0 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        totalItems={filteredIncidents.length}
                        pageSize={PAGE_SIZE}
                    />
                )}
            </div>
        </div>
    );
}

export default IncidentsPage;