
import api from "./api";

export const getIssueActivity = async (
    workspaceId,
    projectId,
    boardId,
    issueId,
    token
) => {
    const response = await api.get(
        `/activities/${workspaceId}/projects/${projectId}/boards/${boardId}/issues/${issueId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data.activities;
};
