import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {getIncidentById} from "../api/incidentApi";
import { getCommentsForIncident, createComment } from "../api/commentApi";

/**
 * useIncidentDetails
 *
 * Fetches a single incident plus its comments together, since the
 * Incident Details page needs both simultaneously. Also exposes a
 * mutation for posting a new comment, which invalidates the comments
 * query on success so the new comment appears immediately.
 */
export function useIncidentDetails(incidentId) {
    const queryClient = useQueryClient();

    const incidentQuery = useQuery({
        queryKey: ["incident", incidentId],
        queryFn: () => getIncidentById(incidentId),
        enabled: !!incidentId,
    });

    const commentsQuery = useQuery({
        queryKey: ["incident", incidentId, "comments"],
        queryFn: () => getCommentsForIncident(incidentId),
        enabled: !!incidentId,
    });

    const addCommentMutation = useMutation({
        mutationFn: (content) => createComment(incidentId, content),
        onSuccess: () => {
            // Refetch comments so the newly posted one appears without
            // a manual page reload
            queryClient.invalidateQueries({ queryKey: ["incident", incidentId, "comments"] });
        },
    });

    return {
        incident: incidentQuery.data?.incident ?? null,
        comments: commentsQuery.data?.comments ?? [],
        isLoading: incidentQuery.isLoading || commentsQuery.isLoading,
        isError: incidentQuery.isError || commentsQuery.isError,
        addComment: addCommentMutation.mutate,
        isAddingComment: addCommentMutation.isPending,
        addCommentError: addCommentMutation.isError,
    };
}