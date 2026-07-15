import { ArrowLeft } from "lucide-react";
import IncidentStatusBadge from "./IncidentStatusBadge";
import IncidentPriorityBadge from "./IncidentPriorityBadge";

function IncidentHeader({ id, title, status, priority, onBack, actions = null }) {
    return (
        <div className="px-6 py-5 border-b border-neutral-100 dark:border-neutral-800">
            <button
                type="button"
                onClick={onBack}
                className={[
                    "inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-800",
                    "dark:text-neutral-400 dark:hover:text-neutral-50",
                    "mb-3 transition-colors duration-150",
                    "outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-[4px]",
                ].join(" ")}
            >
                <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
                Back to Incidents
            </button>

            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                            {id}
                        </span>
                    </div>

                    <h1 className="text-xl font-semibold text-neutral-800 dark:text-neutral-50 truncate mb-2">
                        {title}
                    </h1>

                    <div className="flex items-center gap-3">
                        <IncidentStatusBadge status={status} />
                        <IncidentPriorityBadge priority={priority} />
                    </div>
                </div>

                {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
            </div>
        </div>
    );
}

export default IncidentHeader;