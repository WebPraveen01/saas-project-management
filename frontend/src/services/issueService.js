import api from "./api";

export const assignIssue = async ( workspaceId, projectId, boardId, issueId, assigneeId, token,) => {
  const response = await api.patch(
    `/workspaces/${workspaceId}/projects/${projectId}/boards/${boardId}/issues/${issueId}/assign`,
    {
      assigneeId,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};

export const getIssues = async (workspaceId, projectId, boardId, token) => {
  const response = await api.get(
    `/workspaces/${workspaceId}/projects/${projectId}/boards/${boardId}/issues`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data.issues;
};

export const updateIssue = async ( workspaceId, projectId, boardId, issueId, updates,token) => {
  const response = await api.put(
    `/workspaces/${workspaceId}/projects/${projectId}/boards/${boardId}/issues/${issueId}`,
    updates,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};


export const createIssue = async ( workspaceId, projectId, boardId, issueData, token) => {
    const response = await api.post(
        `/workspaces/${workspaceId}/projects/${projectId}/boards/${boardId}/issues`,
        issueData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};


export const deleteIssue = async ( workspaceId,projectId, boardId, issueId,token,) => {
  const response = await api.delete(
    `/workspaces/${workspaceId}/projects/${projectId}/boards/${boardId}/issues/${issueId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};

