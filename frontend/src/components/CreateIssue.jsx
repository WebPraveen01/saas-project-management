
import { useState } from "react";
import { createIssue } from "../services/issueService";
import "./CreateIssue.css";

function CreateIssue({ workspaceId, projectId, boardId, token, onIssueCreated }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("TODO");
    const [priority, setPriority] = useState("MEDIUM");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit =async (event)=>{
        event.preventDefault();
        if(!title.trim()){
            setError("Issue title is required")
            return;

        }

        try{
            setLoading(true)
            setError("")
            setSuccess("")
            const issueData  ={
                title:title.trim(),
                description:description.trim(),
                status,
                priority
            }

            const response =await createIssue(workspaceId,projectId,boardId,issueData,token)
            setSuccess(response.message);
            onIssueCreated(response.issue);
            setTitle("");
            setDescription("");
            setStatus("TODO");
            setPriority("MEDIUM");
        }catch(error){
         setError(error?.response?.data?.message || "Failed to create issue")
    
    }finally{
        setLoading(false)
    }
}
    
   
return (
    <div className="create-issue-card">

        {!isOpen && (
            <button
                type="button"
                onClick={() => setIsOpen(true)}
            >
                + Create Issue
            </button>
        )}

        {isOpen && (
            <>
                <h2>Create New Issue</h2>

                <form onSubmit={handleSubmit}>
                    {/* Issue Title */}
                    <div className="form-field">
                        <label htmlFor="title">Issue Title</label>

                        <input
                            id="title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter issue title"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="form-field">
                        <label htmlFor="description">Description</label>

                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe the issue"
                            rows={4}
                        />
                    </div>

                    {/* Status */}
                    <div className="form-field">
                        <label htmlFor="status">Status</label>

                        <select
                            id="status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="TODO">To Do</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="IN_REVIEW">In Review</option>
                            <option value="DONE">Done</option>
                        </select>
                    </div>

                    {/* Priority */}
                    <div className="form-field">
                        <label htmlFor="priority">Priority</label>

                        <select
                            id="priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                            <option value="URGENT">Urgent</option>
                        </select>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="form-error">{error}</p>
                    )}

                    {/* Success Message */}
                    {success && (
                        <p className="form-success">{success}</p>
                    )}

                    {/* Form Actions */}
                    <div className="form-actions">
                        <button className="sbt" type="submit" disabled={loading}>
                            {loading ? "Creating..." : "Create Issue"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </>
        )}

    </div>
);


}


export default CreateIssue;
