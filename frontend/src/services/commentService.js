
import api from "./api";

// Get all comments for an issue
export const getComments = async (workspaceId, projectId, boardId, issueId,token) => {
    const response = await api.get(
        `/comments/${workspaceId}/projects/${projectId}/boards/${boardId}/issues/${issueId}/comments`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data.comments;
};

// Add a comment to an issue
export const createComment = async (workspaceId,projectId,boardId, issueId,content, token) => {
    const response = await api.post(
        `/comments/${workspaceId}/projects/${projectId}/boards/${boardId}/issues/${issueId}/comments`,
        {
            content,
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data.comment;
};
