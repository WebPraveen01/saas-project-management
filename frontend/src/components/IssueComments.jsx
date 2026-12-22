
import { useEffect, useState } from "react";
import { getComments, createComment } from "../services/commentService";
import Activity from "./Activity";
import "./IssueComments.css";

const IssueComments = ({
    workspaceId,
    projectId,
    boardId,
    issueId,
    token,
}) => {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [content, setContent] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [showActivity, setShowActivity] = useState(false);

    useEffect(() => {
        if (!issueId) return;

        const fetchComments = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getComments(
                    workspaceId,
                    projectId,
                    boardId,
                    issueId,
                    token
                );

                setComments(data);
            } catch (error) {
                console.error("Error fetching comments:", error);
                setError("Failed to load comments");
            } finally {
                setLoading(false);
            }
        };

        fetchComments();
    }, [workspaceId, projectId, boardId, issueId, token]);

    const handleAddComment = async (e) => {
      e.preventDefault();

      if (!content.trim()) {
        return;
      }

      try {
        setSubmitting(true);
        setError("");

        const newComment = await createComment(
          workspaceId,
          projectId,
          boardId,
          issueId,
          content,
          token,
        );

        setComments((previousComments) => [...previousComments, newComment]);

        setContent("");
      } catch (error) {
        console.error("Error adding comment:", error);
        setError("Failed to add comment");
      } finally {
        setSubmitting(false);
      }
    };

    return (
      <div className="issue-comments">
        <h3>Comments</h3>

        {loading && <p>Loading comments...</p>}

        {error && <p>{error}</p>}

        {!loading && comments.length === 0 && <p>No comments yet.</p>}

        {comments.map((comment) => (
          <div key={comment.id} className="comment-card">
            <strong>{comment.user.name}</strong>
            <p>{comment.content}</p>
            <small>{new Date(comment.createdAt).toLocaleString()}</small>
          </div>
        ))}
        <form onSubmit={handleAddComment} className="comment-form">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            rows="3"
          />

          <button type="submit" disabled={submitting || !content.trim()}>
            {submitting ? "Adding..." : "Add Comment"}
          </button>
        </form>
        {/* <div className="activity-history">
          <button
            type="button"
            onClick={() => setShowActivity((previous) => !previous)}
          >
            {showActivity ? "Hide Activity History" : "Show Activity History"}
          </button>

          {showActivity && (
            <Activity
              workspaceId={workspaceId}
              projectId={projectId}
              boardId={boardId}
              issueId={issueId}
              token={token}
            />
          )}
        </div> */}
      </div>
    );
};

export default IssueComments;

