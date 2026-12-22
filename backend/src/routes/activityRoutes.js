const express = require("express");
const {getIssueActivity } = require("../controllers/activityController");
const authMiddleware = require("../middleware/authMiddleware");
const workspaceMiddleware = require("../middleware/workspaceMiddleware");

const router = express.Router();

// Get activity logs for an issue
router.get("/:workspaceId/projects/:projectId/boards/:boardId/issues/:issueId",authMiddleware,workspaceMiddleware, getIssueActivity);

module.exports = router;