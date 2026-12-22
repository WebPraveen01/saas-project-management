import api from "./api";

// export const getWorkspaceMembers = async (workspaceId, token) => {
//     try {
//         const response = await api.get(
//             `/workspaces/${workspaceId}/members`,
//             {
//                 headers: {
//                     Authorization: `Bearer ${token}`
//                 }
//             }
//         );

//         return response.data.members;

//     } catch (error) {
//         console.error("Error fetching workspace members:", error);
//         throw error;
//     }
// };

export const getWorkspaceMembers = async (workspaceId, token) => {
  const response = await api.get(`/workspaces/${workspaceId}/members`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  //console.log("Complete API response:", response.data);

  return response.data.members;
};

// Fetch workspaces belonging to the logged-in user
export const getWorkspaces = async (token) => {
    const response = await api.get(
        "/workspaces",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data.workspaces;
};


export const createWorkspace = async (name, token) => {
    const response = await api.post(
        "/workspaces",
        { name },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
