
import api from "./api";

// Fetch boards belonging to the selected project
export const getBoards = async (workspaceId, projectId, token) => {
  const response = await api.get(
    `/workspaces/${workspaceId}/projects/${projectId}/boards`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data.boards;
};

// Create a new board
export const createBoard = async (workspaceId, projectId, boardData, token) => {
    const response = await api.post(
        `/workspaces/${workspaceId}/projects/${projectId}/boards`,
        boardData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

// Update an existing board
export const updateBoard = async (workspaceId, projectId, boardId, updates, token) => {
    const response = await api.put(
        `/workspaces/${workspaceId}/projects/${projectId}/boards/${boardId}`,
        updates,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

// Delete an existing board
export const deleteBoard = async (workspaceId, projectId, boardId, token) => {
    const response = await api.delete(
        `/workspaces/${workspaceId}/projects/${projectId}/boards/${boardId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};
