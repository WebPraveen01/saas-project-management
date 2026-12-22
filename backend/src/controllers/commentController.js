const prisma = require("../config/prisma");

// Validate issue and its workspace relationships
const findValidIssue = async (req) => {
    const { workspaceId, projectId, boardId, issueId } = req.params;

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
        return null;
    }

    return issue;
};

// Add a comment to an issue
const createComment = async (req, res) => {
    try {
        const { content } = req.body;
        const { issueId } = req.params;

        if (typeof content !== "string" || !content.trim()) {
            return res.status(400).json({
                message: "Comment content is required",
            });
        }

        const issue = await findValidIssue(req);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found in this workspace",
            });
        }

        const comment = await prisma.comment.create({
            data: {
                content: content.trim(),
                issueId,
                userId: req.user.id,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });

        return res.status(201).json({
            message: "Comment added successfully",
            comment,
        });

    } catch (error) {
        console.error("Create comment error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

// Get all comments for an issue
const getComments = async (req, res) => {
    try {
        const { issueId } = req.params;

        const issue = await findValidIssue(req);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found in this workspace",
            });
        }

        const comments = await prisma.comment.findMany({
            where: {
                issueId,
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
                createdAt: "asc",
            },
        });

        return res.status(200).json({
            message: "Comments fetched successfully",
            comments,
        });

    } catch (error) {
        console.error("Get comments error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

module.exports = {
    createComment,
    getComments,
};