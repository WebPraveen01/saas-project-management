
import api from "./api";

// Fetch projects belonging to the selected workspace
export const getProjects = async (workspaceId, token) => {
    const response = await api.get(
        `/workspaces/${workspaceId}/projects`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data.projects;
};


// Create a project inside the selected workspace
export const createProject = async (workspaceId, name, description, token) => {
    const response = await api.post(
        `/workspaces/${workspaceId}/projects`,
        {
            name,
            description,
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};
