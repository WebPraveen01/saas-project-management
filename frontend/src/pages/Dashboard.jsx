import { useEffect, useState } from "react";
import "./Dashboard.css";
// Existing feature components
import IssueAssignment from "../components/IssueAssignment";
import IssueBoard from "../components/IssueBoard";
import CreateIssue from "../components/CreateIssue";
import EditIssue from "../components/EditIssue";
import IssueComments from "../components/IssueComments";

// API services
import { getWorkspaces , createWorkspace} from "../services/workspaceService";
import { getProjects ,createProject } from "../services/projectService";
import { getBoards ,createBoard } from "../services/boardService";
//import { getIssues } from "../services/issueService";

function Dashboard({ token, user, onLogout }) {

    // Workspace state
    const [workspaces, setWorkspaces] = useState([]);
    const [selectedWorkspace, setSelectedWorkspace] = useState("");
    //creation of new workspace
    const [workspaceName, setWorkspaceName] = useState("");
   const [creatingWorkspace, setCreatingWorkspace] = useState(false);
    
    // Project state
    const [projects, setProjects] = useState([]);
    const [selectedProject, setSelectedProject] = useState("");
    //for creating project
    const [creatingProject, setCreatingProject] = useState(false);

    // Board state
    const [boards, setBoards] = useState([]);
    const [selectedBoard, setSelectedBoard] = useState("");
    const [creatingBoard, setCreatingBoard] = useState(false);

    // Issue state
    // const [issues, setIssues] = useState([]);
    const [selectedIssue, setSelectedIssue] = useState(null);

    // Feature component state
    const [createdIssue, setCreatedIssue] = useState(null);
    const [editingIssue, setEditingIssue] = useState(null);

    // Loading and error states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const selectedMembership  = workspaces.find((membership)=>membership.workspace.id===selectedWorkspace)

    const userRole = selectedMembership?.role;

    const handleCreateWorkspace = async (e) => {
      e.preventDefault();

      try {
        setCreatingWorkspace(true);
        setError("");

        const data = await createWorkspace(workspaceName, token);

        // Refresh workspace list
        const updatedWorkspaces = await getWorkspaces(token);

        setWorkspaces(updatedWorkspaces);

        // Automatically select the newly created workspace
        setSelectedWorkspace(data.workspace.id);

        // Clear input
        setWorkspaceName("");
      } catch (error) {
        console.error("Error creating workspace:", error);

        setError(error.response?.data?.message || "Failed to create workspace");
      } finally {
        setCreatingWorkspace(false);
      }
    };
     
    const handleCreateProject = async (e) => {
      e.preventDefault();

      const formData = new FormData(e.target);

      const name = formData.get("name");
      const description = formData.get("description");

      try {
        setCreatingProject(true);
        setError("");

        await createProject(selectedWorkspace, name, description, token);

        const updatedProjects = await getProjects(selectedWorkspace, token);

        setProjects(updatedProjects);

        setSelectedProject(updatedProjects[updatedProjects.length - 1].id);

        e.target.reset();
      } catch (error) {
        console.error("Error creating project:", error);

        setError(error.response?.data?.message || "Failed to create project");
      } finally {
        setCreatingProject(false);
      }
    };

    const handleCreateBoard = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const boardData = {
        name: formData.get("name"),
        description: formData.get("description"),
    };

    try {
        setCreatingBoard(true);
        setError("");

        await createBoard(
            selectedWorkspace,
            selectedProject,
            boardData,
            token
        );

        const updatedBoards = await getBoards(
            selectedWorkspace,
            selectedProject,
            token
        );

        setBoards(updatedBoards);

        setSelectedBoard(
            updatedBoards[updatedBoards.length - 1].id
        );

        e.target.reset();

    } catch (error) {
        console.error("Error creating board:", error);

        setError(
            error.response?.data?.message ||
            "Failed to create board"
        );
    } finally {
        setCreatingBoard(false);
    }
};
     useEffect(() => {
       const fetchWorkspaces = async () => {
         try {
           setLoading(true);
           setError("");

           const data = await getWorkspaces(token);

           setWorkspaces(data);

           console.log("Fetched workspaces:", data);
         } catch (error) {
           console.error("Error fetching workspaces:", error);

           setError(
             error.response?.data?.message || "Failed to fetch workspaces",
           );
         } finally {
           setLoading(false);
         }
       };

       if (token) {
         fetchWorkspaces();
       }
     }, [token]);

     useEffect(() => {
       const fetchProjects = async () => {
         try {
           setLoading(true);
           setError("");

           const data = await getProjects(selectedWorkspace, token);

           setProjects(data);

           console.log("Fetched projects:", data);
         } catch (error) {
           console.error("Error fetching projects:", error);

           setError(
             error.response?.data?.message || "Failed to fetch projects",
           );

           setProjects([]);
         } finally {
           setLoading(false);
         }
       };

       if (selectedWorkspace) {
         fetchProjects();
       } else {
         setProjects([]);
         setSelectedProject("");
       }
     }, [selectedWorkspace, token]);

     useEffect(() => {
       const fetchBoards = async () => {
         try {
           setLoading(true);
           setError("");

           const data = await getBoards(
             selectedWorkspace,
             selectedProject,
             token,
           );

           setBoards(data);

           console.log("Fetched boards:", data);
         } catch (error) {
           console.error("Error fetching boards:", error);

           setError(error.response?.data?.message || "Failed to fetch boards");

           setBoards([]);
         } finally {
           setLoading(false);
         }
       };

       if (selectedWorkspace && selectedProject) {
         fetchBoards();
       } else {
         setBoards([]);
         setSelectedBoard("");
       }
     }, [selectedWorkspace, selectedProject, token]);

    //  useEffect(() => {
    //    const fetchBoardIssues = async () => {
    //      try {
    //        setLoading(true);
    //        setError("");

    //        const data = await getIssues(
    //          selectedWorkspace,
    //          selectedProject,
    //          selectedBoard,
    //          token,
    //        );

    //        setIssues(data);

    //        console.log("Fetched issues:", data);
    //      } catch (error) {
    //        console.error("Error fetching issues:", error);

    //        setError(error.response?.data?.message || "Failed to fetch issues");

    //        setIssues([]);
    //      } finally {
    //        setLoading(false);
    //      }
    //    };

    //    if (selectedWorkspace && selectedProject && selectedBoard) {
    //      fetchBoardIssues();
    //    } else {
    //      setIssues([]);
    //      setSelectedIssue(null);
    //    }
    //  }, [selectedWorkspace, selectedProject, selectedBoard, token]);

      return (
        <div className="dashboard">
          <h1 className="dashboard-title">Project Management Dashboard</h1>

          <div className="dashboard-header">
            <h2>Welcome, {user.name}</h2>
            <button onClick={onLogout}>Logout</button>
          </div>

          <hr />

          {/* 1. Workspace Selection */}
          <div className="dashboard-section">
            <h2>Select Workspace</h2>

            {loading && <p>Loading workspaces...</p>}
            {error && <p>{error}</p>}

            {!loading && workspaces.length === 0 && (
              <div>
                <p>No workspaces found. Create your first workspace.</p>

                <form onSubmit={handleCreateWorkspace}>
                  <input
                    type="text"
                    placeholder="Enter workspace name"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    required
                  />

                  <button type="submit" disabled={creatingWorkspace}>
                    {creatingWorkspace ? "Creating..." : "Create Workspace"}
                  </button>
                </form>
              </div>
            )}

            {workspaces.length > 0 && (
              <select
                value={selectedWorkspace}
                onChange={(e) => setSelectedWorkspace(e.target.value)}
              >
                <option value="">Select Workspace</option>

                {workspaces.map((membership) => (
                  <option
                    key={membership.workspace.id}
                    value={membership.workspace.id}
                  >
                    {membership.workspace.name} ({membership.role})
                  </option>
                ))}
              </select>
            )}
            {selectedWorkspace && <p>Current Workspace Role: {userRole}</p>}
          </div>

          {/* 2. Project Selection - ADD HERE */}
          <hr />

          <div className="dashboard-section">
            <h2>Select Project</h2>

            {!selectedWorkspace && <p>Please select a workspace first.</p>}

            {selectedWorkspace && projects.length === 0 && (
              <div>
                <p>
                  No projects found in this workspace. Create your first
                  project.
                </p>

                {userRole !== "MEMBER" && (
                  <form onSubmit={handleCreateProject}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter project name"
                      required
                    />

                    <textarea
                      name="description"
                      placeholder="Enter project description"
                    />

                    <button type="submit" disabled={creatingProject}>
                      {creatingProject ? "Creating..." : "Create Project"}
                    </button>
                  </form>
                )}
              </div>
            )}

            {projects.length > 0 && (
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
              >
                <option value="">Select Project</option>

                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <hr />

          {/* 3. Board Selection */}
          <div className="dashboard-section">
            <h2>Select Board</h2>

            {!selectedProject && <p>Please select a project first.</p>}

            {selectedProject && boards.length === 0 && (
              <div>
                <p>No boards found in this project. Create your first board.</p>

                {userRole !== "MEMBER" && (
                  <form onSubmit={handleCreateBoard}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter board name"
                      required
                    />

                    <textarea
                      name="description"
                      placeholder="Enter board description"
                    />

                    <button type="submit" disabled={creatingBoard}>
                      {creatingBoard ? "Creating..." : "Create Board"}
                    </button>
                  </form>
                )}
              </div>
            )}

            {boards.length > 0 && (
              <select
                value={selectedBoard}
                onChange={(e) => setSelectedBoard(e.target.value)}
              >
                <option value="">Select Board</option>

                {boards.map((board) => (
                  <option key={board.id} value={board.id}>
                    {board.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <hr />

          {/* 4. Issue Selection
          <div>
            <h2>Select Issue</h2>

            {!selectedBoard && <p>Please select a board first.</p>}

            {selectedBoard && issues.length === 0 && (
              <p>No issues found in this board.</p>
            )}

            {issues.length > 0 && (
              <select
                value={selectedIssue?.id || ""}
                onChange={(e) => {
                  const issue = issues.find(
                    (item) => item.id === e.target.value,
                  );

                  setSelectedIssue(issue || null);
                }}
              >
                <option value="">Select Issue</option>

                {issues.map((issue) => (
                  <option key={issue.id} value={issue.id}>
                    {issue.title}
                  </option>
                ))}
              </select>
            )}
          </div> */}

          {/* 4. Create New Issue */}
          {selectedWorkspace && selectedProject && selectedBoard && (
           <div className="dashboard-create-issue"> 
                <CreateIssue
                workspaceId={selectedWorkspace}
                projectId={selectedProject}
                boardId={selectedBoard}
                token={token}
                onIssueCreated={(issue) => setCreatedIssue(issue)}
                />
            </div>
          )}

          {/* 4. Kanban Issue Board */}

          {/* 4. Kanban Board and Issue Details Sidebar */}
          {selectedWorkspace && selectedProject && selectedBoard && (
            <div className="dashboard-board-layout">
              {/* Kanban Board */}
              <div className="dashboard-kanban">
                <IssueBoard
                  workspaceId={selectedWorkspace}
                  projectId={selectedProject}
                  boardId={selectedBoard}
                  token={token}
                  selectedIssue={selectedIssue}
                  setSelectedIssue={setSelectedIssue}
                  createdIssue={createdIssue}
                  setEditingIssue={setEditingIssue}
                  userRole={userRole}
                />
              </div>

              {/* Right Side Issue Details */}
              {selectedIssue && (
                <div className="dashboard-issue-details">
                  <div className="issue-details-header">
                    <h2>Issue Details</h2>

                    <button onClick={() => setSelectedIssue(null)}>
                      Close
                    </button>
                  </div>

                  <h3>{selectedIssue.title}</h3>

                  <p>
                    <strong>Description:</strong>{" "}
                    {selectedIssue.description || "No description"}
                  </p>

                  <p>
                    <strong>Status:</strong> {selectedIssue.status}
                  </p>

                  <p>
                    <strong>Priority:</strong> {selectedIssue.priority}
                  </p>

                  <p>
                    <strong>Assignee:</strong>{" "}
                    {selectedIssue.assignee?.name || "Unassigned"}
                  </p>

                  <hr />

                  <IssueAssignment
                    workspaceId={selectedWorkspace}
                    projectId={selectedProject}
                    boardId={selectedBoard}
                    token={token}
                    selectedIssue={selectedIssue}
                    onIssueAssigned={(updatedIssue) => {
                      setSelectedIssue(updatedIssue);
                      setCreatedIssue(updatedIssue);
                    }}
                  />
                  <IssueComments
                    workspaceId={selectedWorkspace}
                    projectId={selectedProject}
                    boardId={selectedBoard}
                    issueId={selectedIssue.id}
                    token={token}
                  />
                </div>
              )}
            </div>
          )}
          {editingIssue &&
            selectedWorkspace &&
            selectedProject &&
            selectedBoard && (
              <EditIssue
                workspaceId={selectedWorkspace}
                projectId={selectedProject}
                boardId={selectedBoard}
                token={token}
                editingIssue={editingIssue}
                setEditingIssue={setEditingIssue}
                onIssueUpdated={(updatedIssue) => {
                  setCreatedIssue(updatedIssue);
                  setSelectedIssue(updatedIssue);
                }}
              />
            )}
        </div>
      );
}

export default Dashboard;