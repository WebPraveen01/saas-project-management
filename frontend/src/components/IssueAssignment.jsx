
import { useEffect, useState } from "react";
import { getWorkspaceMembers } from "../services/workspaceService";
import { assignIssue } from "../services/issueService";
import Activity from "./Activity";
import "./IssueAssignment.css";

function IssueAssignment({
    workspaceId,
    token,
    projectId,
    boardId,
    selectedIssue,
    onIssueAssigned,
}) {
    const [members, setMembers] = useState([]);
    const [selectedAssignee, setSelectedAssignee] = useState("");
    const [loading, setLoading] = useState(false);
    const [assigning, setAssigning] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [showActivity, setShowActivity] = useState(false);

    // Fetch workspace members
    useEffect(() => {
        const fetchMembers = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getWorkspaceMembers(
                    workspaceId,
                    token
                );

                setMembers(data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to fetch workspace members"
                );
            } finally {
                setLoading(false);
            }
        };

        if (workspaceId && token) {
            fetchMembers();
        }
    }, [workspaceId, token]);

    // Sync dropdown with the currently selected issue
    useEffect(() => {
        setSelectedAssignee(
            selectedIssue?.assigneeId || "UNASSIGNED"
        );
        setError("");
        setSuccess("");
        setShowActivity(false);
    }, [selectedIssue?.id, selectedIssue?.assigneeId]);

    // Assign issue to a workspace member
    const handleAssign = async () => {
        if (!selectedIssue) {
            setError("Please select an issue first");
            return;
        }

        if (!selectedAssignee) {
            setError("Please select a member");
            return;
        }

        try {
            setAssigning(true);
            setError("");
            setSuccess("");

            const assigneeId =
                selectedAssignee === "UNASSIGNED"
                    ? null
                    : selectedAssignee;

            const response = await assignIssue(
                workspaceId,
                projectId,
                boardId,
                selectedIssue.id,
                assigneeId,
                token
            );

            setSuccess(response.message);

            // Send the updated issue back to Dashboard
            onIssueAssigned ?.(response.issue);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to assign issue"
            );
        } finally {
            setAssigning(false);
        }
    };

    if (!selectedIssue) {
        return null;
    }

    return (
        <div className="issue-assignment-card">
            <h3>Assign Issue</h3>

            {loading && <p>Loading workspace members...</p>}

            {error && (
                <p className="assignment-error">{error}</p>
            )}

            {!loading && (
                <>
                    <div className="assignment-field">
                        <label htmlFor="assignee">
                            Select Assignee:
                        </label>

                        <select
                            id="assignee"
                            className="assignment-select"
                            value={selectedAssignee}
                            onChange={(e) =>
                                setSelectedAssignee(e.target.value)
                            }
                        >
                            <option value="UNASSIGNED">
                                Unassigned
                            </option>

                            {members.map((member) => (
                                <option
                                    key={member.id}
                                    value={member.user.id}
                                >
                                    {member.user.name} ({member.role})
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        className="assignment-button"
                        onClick={handleAssign}
                        disabled={!selectedAssignee || assigning}
                    >
                        {assigning ? "Assigning..." : "Assign Issue"}
                    </button>

                    {success && (
                        <p className="assignment-success">
                            {success}
                        </p>
                    )}

                    <div className="assignee-details">
                        <h4>Current Assignee</h4>

                        {selectedIssue.assignee ? (
                            <p>
                                {selectedIssue.assignee.name}
                            </p>
                        ) : (
                            <p>Unassigned</p>
                        )}
                    </div>

                    <div className="activity-section">
                        <button
                            type="button"
                            className="activity-toggle-button"
                            onClick={() =>
                                setShowActivity((previous) => !previous)
                            }
                        >
                            {showActivity
                                ? "▼ Hide Activity History"
                                : "▶ Show Activity History"}
                        </button>

                        {showActivity && (
                            <Activity
                                workspaceId={workspaceId}
                                projectId={projectId}
                                boardId={boardId}
                                issueId={selectedIssue.id}
                                token={token}
                            />
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default IssueAssignment;
