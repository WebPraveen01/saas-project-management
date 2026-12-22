
import { useEffect, useState } from "react";
import { getIssueActivity } from "../services/activityService";

const Activity = ({ workspaceId, projectId, boardId, issueId,token}) => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!issueId || !token) return;

        const fetchActivity = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getIssueActivity( workspaceId, projectId, boardId,issueId, token );
                console.log("Selected Issue ID:", issueId);
                console.log("Activity API Response:", data);

                setActivities(data);
            } catch (error) {
                console.error("Error fetching activity:", error);
                setError(
                    error.response?.data?.message ||
                    "Failed to load activity history"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchActivity();
    }, [workspaceId, projectId, boardId, issueId, token]);

    if (loading) return <p>Loading activity...</p>;

    if (error) return <p>{error}</p>;

    if (activities.length === 0) {
        return <p>No activity history available.</p>;
    }

    return (
        <div className="activity-list">
            {activities.map((activity) => (
                <div key={activity.id} className="activity-card">
                    <strong>{activity.user.name}</strong>

                    <p>{activity.details || activity.action}</p>

                    <small>
                        {new Date(activity.createdAt).toLocaleString()}
                    </small>
                </div>
            ))}
        </div>
    );
};

export default Activity;
