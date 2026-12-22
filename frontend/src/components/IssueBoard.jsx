import { useEffect, useState } from "react";
import { getIssues, updateIssue ,deleteIssue } from "../services/issueService";
import "./IssueBoard.css";

function IssueBoard({ workspaceId, projectId, boardId, token ,selectedIssue ,setSelectedIssue,createdIssue, setEditingIssue,userRole}) {

    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [draggedIssueId, setDraggedIssueId] = useState(null);

     useEffect(()=>{
        const fetchBoardIssues = async ()=>{   
        try{
            setLoading(true)
            setError("")

            const data = await getIssues(workspaceId,projectId,boardId,token)
            setIssues(data)

        }catch(error){
            setError(error.response?.data?.message || "Failed to fetch board issue")
        }finally{
            setLoading(false)
        }
     }
     if(workspaceId && projectId && boardId && token){
        fetchBoardIssues();
     }
     },[workspaceId, projectId, boardId, token])

     useEffect(() => {
       if (!createdIssue) return;

       setIssues((previousIssues) => {
         const issueExists = previousIssues.some(
           (issue) => issue.id === createdIssue.id,
         );

         if (issueExists) {
           return previousIssues.map((issue) =>
             issue.id === createdIssue.id ? createdIssue : issue,
           );
         }

         return [...previousIssues, createdIssue];
       });
     }, [createdIssue]);

     const todoIssues = issues.filter((issue) => issue.status === "TODO");
     const inProgressIssues = issues.filter((issue) => issue.status === "IN_PROGRESS",);
     const doneIssues = issues.filter((issue) => issue.status === "DONE");
     const inReviewIssues = issues.filter((issue) => issue.status === "IN_REVIEW");

      const handleDragStart = (event, issueId) => {
        setDraggedIssueId(issueId);
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", issueId);
      };

      const handleDragOver = (e)=>{
         e.preventDefault();
         e.dataTransfer.dropEffect = "move";
      }

      
const handleDrop = async (event, newStatus) => {
  event.preventDefault();

  const issueId = event.dataTransfer.getData("text/plain") || draggedIssueId;

  const draggedIssue = issues.find((issue) => issue.id === issueId);

  if (!draggedIssue || draggedIssue.status === newStatus) {
    setDraggedIssueId(null);
    return;
  }

  try {
    setError("");

    const response = await updateIssue(
      workspaceId,
      projectId,
      boardId,
      issueId,
      { status: newStatus },
      token,
    );

    // Update the Kanban board
    setIssues((previousIssues) =>
      previousIssues.map((issue) =>
        issue.id === issueId
          ? {
              ...issue,
              ...response.issue,
              assignee: Object.prototype.hasOwnProperty.call(
                response.issue,
                "assignee",
              )
                ? response.issue.assignee
                : issue.assignee,
            }
          : issue,
      ),
    );

    // Update the shared issue state
    setSelectedIssue((previousIssue) => {
      if (previousIssue?.id !== issueId) {
        return previousIssue;
      }

      return {
        ...previousIssue,
        ...response.issue,
        assignee: Object.prototype.hasOwnProperty.call(
          response.issue,
          "assignee",
        )
          ? response.issue.assignee
          : previousIssue.assignee,
      };
    });
  } catch (error) {
    setError(error.response?.data?.message || "Failed to update issue status");
  } finally {
    setDraggedIssueId(null);
  }
};

const handleDeleteIssue = async (issueId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this issue?",
  );

  if (!confirmDelete) return;

  try {
    setError("");

    await deleteIssue(workspaceId, projectId, boardId, issueId, token);

    // Remove the deleted issue from the board
    setIssues((previousIssues) =>
      previousIssues.filter((issue) => issue.id !== issueId),
    );

    // Clear selected issue if it was deleted
    setSelectedIssue((previousIssue) =>
      previousIssue?.id === issueId ? null : previousIssue,
    );
  } catch (error) {
    setError(error.response?.data?.message || "Failed to delete issue");
  }
};


    
    return (
      <div className="kanban-container">
        <h2>Kanban Board</h2>

        {loading && <p>Loading issues...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <>
            <p>Total Issues: {issues.length}</p>

            <div className="kanban-board">
              {/* TODO Column */}
              <section
                className="kanban-column"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, "TODO")}
              >
                <h3>To Do ({todoIssues.length})</h3>

                {todoIssues.length === 0 ? (
                  <p>No issues here</p>
                ) : (
                  todoIssues.map((issue) => (
                    <article
                      key={issue.id}
                      className={`issue-card ${
                        selectedIssue?.id === issue.id ? "selected-issue" : ""
                      }`}
                      draggable={true}
                      onClick={() => {
                        console.log("Clicked issue:", issue);
                        setSelectedIssue(issue);
                      }}
                      onDragStart={(e) => handleDragStart(e, issue.id)}
                    >
                      <h4>{issue.title}</h4>
                      <span
                        className={`status-badge status-${issue.status.toLowerCase()}`}
                      >
                        {issue.status.replaceAll("_", " ")}
                      </span>
                      <p>{issue.description}</p>
                      <p>Priority: {issue.priority}</p>
                      <p>Assignee: {issue.assignee?.name || "Unassigned"}</p>
                      <div className="issue-card-actions">
                        <button
                          className="edit-issue-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingIssue(issue);
                          }}
                        >
                          Edit
                        </button>
                        {userRole !== "MEMBER" && (
                          <button
                            className="delete-issue-btn"
                            onClick={() => handleDeleteIssue(issue.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </section>

              {/* IN_PROGRESS Column */}
              <section
                className="kanban-column"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, "IN_PROGRESS")}
              >
                <h3>In Progress ({inProgressIssues.length})</h3>

                {inProgressIssues.length === 0 ? (
                  <p>No issues here</p>
                ) : (
                  inProgressIssues.map((issue) => (
                    <article
                      key={issue.id}
                      className={`issue-card ${
                        selectedIssue?.id === issue.id ? "selected-issue" : ""
                      }`}
                      onClick={() => setSelectedIssue(issue)}
                      draggable={true}
                      onDragStart={(e) => handleDragStart(e, issue.id)}
                    >
                      <h4>{issue.title}</h4>
                      <span
                        className={`status-badge status-${issue.status.toLowerCase()}`}
                      >
                        {issue.status.replaceAll("_", " ")}
                      </span>
                      <p>{issue.description}</p>
                      <p>Priority: {issue.priority}</p>
                      <p>Assignee: {issue.assignee?.name || "Unassigned"}</p>
                      <div className="issue-card-actions">
                        <button
                          className="edit-issue-btn"
                          onClick={() => setEditingIssue(issue)}
                        >
                          Edit
                        </button>
                        {userRole !== "MEMBER" && (
                          <button
                            className="delete-issue-btn"
                            onClick={() => handleDeleteIssue(issue.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </section>

              {/* IN_REVIEW Column */}
              <section
                className="kanban-column"
                onDragOver={handleDragOver}
                onDrop={(event) => handleDrop(event, "IN_REVIEW")}
              >
                <h3>In Review ({inReviewIssues.length})</h3>

                {inReviewIssues.length === 0 ? (
                  <p>No issues here</p>
                ) : (
                  inReviewIssues.map((issue) => (
                    <article
                      key={issue.id}
                      className={`issue-card ${
                        selectedIssue?.id === issue.id ? "selected-issue" : ""
                      }`}
                      onClick={() => setSelectedIssue(issue)}
                      draggable={true}
                      onDragStart={(event) => handleDragStart(event, issue.id)}
                    >
                      <h4>{issue.title}</h4>

                      <span
                        className={`status-badge status-${issue.status.toLowerCase()}`}
                      >
                        {issue.status.replaceAll("_", " ")}
                      </span>

                      <p>{issue.description}</p>

                      <p>Priority: {issue.priority}</p>

                      <p>Assignee: {issue.assignee?.name || "Unassigned"}</p>
                      <div className="issue-card-actions">
                        <button
                          className="edit-issue-btn"
                          onClick={() => setEditingIssue(issue)}
                        >
                          Edit
                        </button>
                        {userRole !== "MEMBER" && (
                          <button
                            className="delete-issue-btn"
                            onClick={() => handleDeleteIssue(issue.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </section>

              {/* DONE Column */}
              <section
                className="kanban-column"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, "DONE")}
              >
                <h3>Done ({doneIssues.length})</h3>

                {doneIssues.length === 0 ? (
                  <p>No issues here</p>
                ) : (
                  doneIssues.map((issue) => (
                    <article
                      key={issue.id}
                      className={`issue-card ${
                        selectedIssue?.id === issue.id ? "selected-issue" : ""
                      }`}
                      onClick={() => setSelectedIssue(issue)}
                      draggable={true}
                      onDragStart={(e) => handleDragStart(e, issue.id)}
                    >
                      <h4>{issue.title}</h4>
                      <span
                        className={`status-badge status-${issue.status.toLowerCase()}`}
                      >
                        {issue.status.replaceAll("_", " ")}
                      </span>
                      <p>{issue.description}</p>
                      <p>Priority: {issue.priority}</p>
                      <p>Assignee: {issue.assignee?.name || "Unassigned"}</p>
                      <div className="issue-card-actions">
                        <button
                          className="edit-issue-btn"
                          onClick={() => setEditingIssue(issue)}
                        >
                          Edit
                        </button>
                        {userRole !== "MEMBER" && (
                          <button
                            className="delete-issue-btn"
                            onClick={() => handleDeleteIssue(issue.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </section>
            </div>
          </>
        )}
      </div>
    );

}

export default IssueBoard;