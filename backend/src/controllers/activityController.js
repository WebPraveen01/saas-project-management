
const prisma = require("../config/prisma");

// Get activity logs for an issue
const getIssueActivity = async (req, res) => {
    try {
        const { workspaceId, projectId, boardId, issueId } = req.params;

        // 1. Verify issue belongs to the workspace
        const issue = await prisma.issue.findFirst({
            where: {
                id: issueId,
                boardId,
            },
            include: {
                board: {
                    include: {
                        project: true,
                    },
                },
            },
        });

        if (
            !issue ||
            issue.board.projectId !== projectId ||
            issue.board.project.workspaceId !== workspaceId
        ) {
            return res.status(404).json({
                message: "Issue not found in this workspace",
            });
        }

        // 2. Fetch activity logs
        const activities = await prisma.auditLog.findMany({
            where: {
                issueId: issueId,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        // 3. Return activity logs
        return res.status(200).json({
            message: "Issue activity fetched successfully",
            activities,
        });

    } catch (error) {
        console.error("Get issue activity error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

module.exports = {
    getIssueActivity,
};
