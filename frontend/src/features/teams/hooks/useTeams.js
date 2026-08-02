import { useQuery } from "@tanstack/react-query";
import { getTeams } from "../api/teamApi";

/**
 * useTeams
 *
 * Fetches all teams. Used today for the Create Incident form's team
 * dropdown; will be reused as-is once a full Teams management page
 * is built later.
 */
export function useTeams() {
    return useQuery({
        queryKey: ["teams"],
        queryFn: getTeams,
    });
}