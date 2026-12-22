
import { useEffect, useState } from "react";
import { updateIssue } from "../services/issueService";
import "./EditIssue.css";

 const EditIssue = ({
  workspaceId,
  projectId,
  boardId,
  token,
  editingIssue,
  setEditingIssue,
  onIssueUpdated,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("TODO");
  const [priority, setPriority] = useState("MEDIUM");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingIssue) {
      setTitle(editingIssue.title || "");
      setDescription(editingIssue.description || "");
      setStatus(editingIssue.status || "TODO");
      setPriority(editingIssue.priority || "MEDIUM");
      setError("");
    }
  }, [editingIssue]);

  if (!editingIssue) {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    try {
      const updates = {
        title: title.trim(),
        description,
        status,
        priority,
      };

      const response = await updateIssue(
        workspaceId,
        projectId,
        boardId,
        editingIssue.id,
        updates,
        token
      );

      onIssueUpdated(response.issue);
      setEditingIssue(null);
    } catch (error) {
      console.error("Error updating issue:", error);
      setError(
        error.response?.data?.message || "Failed to update issue"
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="edit-issue-form">
      <h2 className="edit-issue-title">Edit Issue</h2>

      {error && <p>{error}</p>}

      <label>Title</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter issue title"
      />

      <label>Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter description"
      />

      <label>Status</label>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="TODO">Todo</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="IN_REVIEW">In Review</option>
        <option value="DONE">Done</option>
      </select>

      <label>Priority</label>
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
        <option value="URGENT">Urgent</option>
      </select>

      <button type="submit">Save Changes</button>
      <button
        type="button"
        onClick={() => setEditingIssue(null)}
      >
        Cancel
      </button>
    </form>
  );
};

export default EditIssue;
