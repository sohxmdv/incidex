import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/userApi";

/**
 * useUsers
 *
 * Fetches users, optionally filtered (e.g. by active status). Used
 * today for the Create Incident form's assignee dropdown; will be
 * reused for the Admin Users page later.
 */
export function useUsers(params = {}) {
    return useQuery({
        queryKey: ["users", params],
        queryFn: () => getUsers(params),
    });
}