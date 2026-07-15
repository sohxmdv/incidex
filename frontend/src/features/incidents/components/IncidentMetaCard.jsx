/**
 * IncidentMetaCard
 *
 * Metadata panel for the Incident Details page (Design System §7 —
 * sticky side panel on desktop, collapsible section on smaller viewports
 * per UX Architecture). Purely presentational — displays whatever
 * metadata fields it's given, no data fetching or editing logic.
 *
 * Props:
 * - reporter: string (required)
 * - assignee: string | null (required)
 * - team: string (required)
 * - createdAt: string (required) — pre-formatted
 * - updatedAt: string (required) — pre-formatted
 */
function MetaRow({ label, value }) {
    return (
        <div className="flex items-center justify-between gap-3 py-2.5 border-b border-neutral-100 dark:border-neutral-800 last:border-b-0">
            <span className="text-xs text-neutral-500 dark:text-neutral-400">{label}</span>
            <span className="text-sm text-neutral-700 dark:text-neutral-200 text-right truncate">
                {value}
            </span>
        </div>
    );
}

function IncidentMetaCard({ reporter, assignee, team, createdAt, updatedAt }) {
    return (
        <div className="rounded-md border border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900">
            <div className="px-4 py-3 border-b border-neutral-100 dark:border-neutral-800">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                    Details
                </h2>
            </div>

            <div className="px-4">
                <MetaRow label="Reporter" value={reporter} />
                <MetaRow
                    label="Assignee"
                    value={
                        assignee ?? (
                            <span className="text-neutral-400 dark:text-neutral-500">Unassigned</span>
                        )
                    }
                />
                <MetaRow label="Team" value={team} />
                <MetaRow label="Created" value={createdAt} />
                <MetaRow label="Updated" value={updatedAt} />
            </div>
        </div>
    );
}

export default IncidentMetaCard;