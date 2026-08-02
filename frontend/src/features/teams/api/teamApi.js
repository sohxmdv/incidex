import apiClient from "../../../lib/axios";

/**
 * teamApi
 *
 * Raw API functions for the Team entity. Only getTeams is needed today
 * (for the Create Incident form's team dropdown) - full CRUD functions
 * (create, update, member management) will be added here when Teams
 * management is built out in a later step, extending this file rather
 * than creating a new one.
 */

export const getTeams = async () => {
    const response = await apiClient.get("/teams");
    return response.data;
};