const express = require("express");
const { createComment, getComments} = require("../controllers/commentController");
const authMiddleware = require("../middleware/authMiddleware");
const workspaceMiddleware = require("../middleware/workspaceMiddleware");

const router = express.Router();

router.post( "/:workspaceId/projects/:projectId/boards/:boardId/issues/:issueId/comments",
    authMiddleware,
    workspaceMiddleware,
    createComment
);

router.get(
    "/:workspaceId/projects/:projectId/boards/:boardId/issues/:issueId/comments",
    authMiddleware,
    workspaceMiddleware,
    getComments
);

module.exports = router;