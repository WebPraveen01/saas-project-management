const { createProject ,getProjects , updateProject, deleteProject} = require("../controllers/projectController");
const { createBoard ,getBoards ,updateBoard , deleteBoard } = require("../controllers/boardController");
const { createIssue, getIssues, updateIssue , deleteIssue, assignIssue} = require("../controllers/issueController");

const express = require("express");
const { createWorkspace,getWorkspaces, getWorkspaceMembers ,addWorkspaceMember } = require("../controllers/workspaceController");
const authMiddleware = require("../middleware/authMiddleware");
const workspaceMiddleware = require("../middleware/workspaceMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();
router.post("/", authMiddleware, createWorkspace);
router.get("/", authMiddleware, getWorkspaces);
router.get("/:workspaceId/access-check",authMiddleware,workspaceMiddleware,(req,res)=>{
    return res.status(200).json({
        message:"Workspace access granted",
        role: req.workspaceMember.role

    })
})
router.get("/:workspaceId/admin-check",authMiddleware,workspaceMiddleware,roleMiddleware("OWNER", "ADMIN"),(req,res)=>{
    return res.status(200).json({
        message:"You have permission to manage this workspace",
        role: req.workspaceMember.role
    })
})
router.get( "/:workspaceId/members",authMiddleware, workspaceMiddleware, getWorkspaceMembers );
router.post("/:workspaceId/projects",authMiddleware, workspaceMiddleware, createProject);
router.get( "/:workspaceId/projects",authMiddleware, workspaceMiddleware,getProjects );
router.put("/:workspaceId/projects/:projectId",authMiddleware, workspaceMiddleware, updateProject);
router.delete("/:workspaceId/projects/:projectId",authMiddleware, workspaceMiddleware, roleMiddleware("OWNER", "ADMIN"), deleteProject);
router.post("/:workspaceId/projects/:projectId/boards", authMiddleware, workspaceMiddleware,createBoard );
router.get("/:workspaceId/projects/:projectId/boards", authMiddleware,workspaceMiddleware, getBoards);
router.put("/:workspaceId/projects/:projectId/boards/:boardId",authMiddleware, workspaceMiddleware,updateBoard);
router.delete("/:workspaceId/projects/:projectId/boards/:boardId", authMiddleware, workspaceMiddleware,roleMiddleware("OWNER", "ADMIN"),deleteBoard );
router.post("/:workspaceId/projects/:projectId/boards/:boardId/issues", authMiddleware, workspaceMiddleware, createIssue);
router.get("/:workspaceId/projects/:projectId/boards/:boardId/issues", authMiddleware, workspaceMiddleware,getIssues );
router.put("/:workspaceId/projects/:projectId/boards/:boardId/issues/:issueId",authMiddleware, workspaceMiddleware, updateIssue );
router.delete("/:workspaceId/projects/:projectId/boards/:boardId/issues/:issueId", authMiddleware, workspaceMiddleware,roleMiddleware("OWNER", "ADMIN"),deleteIssue);router.patch("/:workspaceId/projects/:projectId/boards/:boardId/issues/:issueId/assign",authMiddleware, workspaceMiddleware,assignIssue );
router.post("/:workspaceId/members", authMiddleware, workspaceMiddleware, roleMiddleware("OWNER", "ADMIN"), addWorkspaceMember);
module.exports = router;