const prisma = require("../config/prisma");

const createIssue = async (req, res) => {
    try {
        const { title, description, status, priority } = req.body;
        const { workspaceId, projectId, boardId } = req.params;

        // 1. Check whether project belongs to workspace
        const existingProject = await prisma.project.findFirst({
            where: {
                id: projectId,
                workspaceId
            }
        });

        if (!existingProject) {
            return res.status(404).json({
                message: "Project not found in this workspace"
            });
        }

        // 2. Check whether board belongs to project
        const existingBoard = await prisma.board.findFirst({
            where: {
                id: boardId,
                projectId
            }
        });

        if (!existingBoard) {
            return res.status(404).json({
                message: "Board not found in this project"
            });
        }

        // 3. Validate issue title
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Issue title is required"
            });
        }

        // 4. Validate issue status
        const allowedStatuses = [
            "TODO",
            "IN_PROGRESS",
            "IN_REVIEW",
            "DONE"
        ];

        if (status !== undefined && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid issue status"
            });
        }

        // 5. Validate issue priority
        const allowedPriorities = [
            "LOW",
            "MEDIUM",
            "HIGH",
            "URGENT"
        ];

        if (priority !== undefined && !allowedPriorities.includes(priority)) {
            return res.status(400).json({
                message: "Invalid issue priority"
            });
        }

        // 6. Create issue
        const issue = await prisma.issue.create({
            data: {
                title: title.trim(),
                description,
                status,
                priority,
                boardId
            }
        });
        
        // 7. Create audit log
        await prisma.auditLog.create({
        data: {
            action: "ISSUE_CREATED",
            details: `Created issue: ${issue.title}`,
            issueId: issue.id,
            userId: req.user.id,
        },
        });
        // 8. Return response
        return res.status(201).json({
            message: "Issue created successfully",
            issue
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const getIssues = async (req,res)=>{
    try{
        const { workspaceId, projectId, boardId } = req.params;
        const existingProject = await prisma.project.findFirst({
          where: {
            id: projectId,
            workspaceId,
          },
        });

        if (!existingProject) {
          return res.status(404).json({
            message: "Project not found in this workspace",
          });
        }
         const existingBoard = await prisma.board.findFirst({
           where: {
             id: boardId,
             projectId,
           },
         });
         if (!existingBoard) {
           return res.status(404).json({
             message: "Board not found in this project",
           });
         }
          const issues = await prisma.issue.findMany({
            where: {
              boardId,
            },
            include: {
              assignee: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          });

         return res.status(200).json({
           message: "Issues fetched successfully",
           issues,
         });

    }catch(error){
        console.log(error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

const updateIssue  = async (req,res)=>{
    try{
      const { title, description, status, priority } = req.body;
      const { workspaceId, projectId, boardId, issueId } = req.params;

      const existingProject = await prisma.project.findFirst({
        where: {
          id: projectId,
          workspaceId,
        },
      });

      if (!existingProject) {
        return res.status(404).json({
          message: "Project not found in this workspace",
        });
      }

      const existingBoard = await prisma.board.findFirst({
        where: {
          id: boardId,
          projectId,
        },
      });

      if (!existingBoard) {
        return res.status(404).json({
          message: "Board not found in this project",
        });
      }

      const existingIssue = await prisma.issue.findFirst({
        where: {
          id: issueId,
          boardId,
        },
      });
      if (!existingIssue) {
        return res.status(404).json({
          message: "Issue not found in this board",
        });
      }

      if (title !== undefined && (typeof title !== "string" || !title.trim())) {
        return res.status(400).json({
          message: "Issue title cannot be empty",
        });
      }

      const allowedStatuses = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];

      if (status !== undefined && !allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid issue status",
        });
      }

      const allowedPriorities = ["LOW", "MEDIUM", "HIGH", "URGENT"];

      if (priority !== undefined && !allowedPriorities.includes(priority)) {
        return res.status(400).json({
          message: "Invalid issue priority",
        });
      }

      const updatedIssue = await prisma.issue.update({
        where: {
          id: issueId,
        },
        data: {
          title: title !== undefined ? title.trim() : undefined,
          description,
          status,
          priority,
        },
      });
      // Create audit log when issue status changes
      if (existingIssue.status !== updatedIssue.status) {
        await prisma.auditLog.create({
          data: {
            action: "STATUS_CHANGED",
            details: `Status changed from ${existingIssue.status} to ${updatedIssue.status}`,
            issueId: updatedIssue.id,
            userId: req.user.id,
          },
        });
      }
      // Create audit log when issue priority changes
      if (existingIssue.priority !== updatedIssue.priority) {
        await prisma.auditLog.create({
          data: {
            action: "PRIORITY_CHANGED",
            details: `Priority changed from ${existingIssue.priority} to ${updatedIssue.priority}`,
            issueId: updatedIssue.id,
            userId: req.user.id,
          },
        });
      }
       

      // Create audit log when issue title changes
        if (existingIssue.title !== updatedIssue.title) {
        await prisma.auditLog.create({
            data: {
            action: "TITLE_CHANGED",
            details: `Title changed from "${existingIssue.title}" to "${updatedIssue.title}"`,
            issueId: updatedIssue.id,
            userId: req.user.id,
            },
        });
        }

        // Create audit log when issue description changes
        if (existingIssue.description !== updatedIssue.description) {
            await prisma.auditLog.create({
                data: {
                    action: "DESCRIPTION_CHANGED",
                    details: "Issue description was updated",
                    issueId: updatedIssue.id,
                    userId: req.user.id,
                },
            });
        }
      return res.status(200).json({
        message: "Issue updated successfully",
        issue: updatedIssue,
      });
    }catch(error){
        console.log(error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

const deleteIssue = async (req,res)=>{
    try{
        const { workspaceId, projectId, boardId, issueId } = req.params;
        const existingProject  = await prisma.project.findFirst({
            where:{
                id:projectId,workspaceId
            }
        })
        if (!existingProject) {
          return res.status(404).json({
            message: "Project not found in this workspace",
          });
        }
        const existingBoard = await prisma.board.findFirst({
          where: {
            id: boardId,
            projectId,
          },
        });
        if (!existingBoard) {
          return res.status(404).json({
            message: "Board not found in this project",
          });
        }
        const existingIssue = await prisma.issue.findFirst({
          where: {
            id: issueId,
            boardId,
          },
        });
        if (!existingIssue) {
          return res.status(404).json({
            message: "Issue not found in this board",
          });
        }
        const deletedIssue = await prisma.issue.delete({
          where: {
            id: issueId,
          },
        });
        return res.status(200).json({
          message: "Issue deleted successfully",
          issue: deletedIssue,
        });

    }catch(error){
        console.log(error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

const assignIssue = async (req, res) => {
    try {
        const { workspaceId, projectId, boardId, issueId } = req.params;
        const { assigneeId } = req.body || {};

        // 1. Verify project belongs to workspace
        const existingProject = await prisma.project.findFirst({
            where: {
                id: projectId,
                workspaceId
            }
        });

        if (!existingProject) {
            return res.status(404).json({
                message: "Project not found in this workspace"
            });
        }

        // 2. Verify board belongs to project
        const existingBoard = await prisma.board.findFirst({
            where: {
                id: boardId,
                projectId
            }
        });

        if (!existingBoard) {
            return res.status(404).json({
                message: "Board not found in this project"
            });
        }

        // 3. Verify issue belongs to board
        const existingIssue = await prisma.issue.findFirst({
            where: {
                id: issueId,
                boardId
            }
        });

        if (!existingIssue) {
            return res.status(404).json({
                message: "Issue not found in this board"
            });
        }

        // 4. Validate assigneeId
        if (
            assigneeId === undefined ||
            (assigneeId !== null &&
                (typeof assigneeId !== "string" || !assigneeId.trim()))
        ) {
            return res.status(400).json({
                message: "Valid assigneeId is required"
            });
        }

        // 5. Verify user belongs to workspace
        if (assigneeId !== null) {
            const existingMember = await prisma.workspaceMember.findFirst({
                where: {
                    userId: assigneeId.trim(),
                    workspaceId
                }
            });

            if (!existingMember) {
                return res.status(404).json({
                    message: "Assignee is not a member of this workspace"
                });
            }
        }

        // 6. Update issue assignment
        const updatedIssue = await prisma.issue.update({
          where: {
            id: issueId,
          },
          data: {
            assigneeId: assigneeId === null ? null : assigneeId.trim(),
          },
          include: {
            assignee: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        });

        // 7. Create audit log when issue assignee changes
        if (existingIssue.assigneeId !== updatedIssue.assigneeId) {
          let details;

          if (
            existingIssue.assigneeId === null &&
            updatedIssue.assigneeId !== null
          ) {
            details = `Issue assigned to ${updatedIssue.assignee.name}`;
          } else if (updatedIssue.assigneeId === null) {
            details = `Issue unassigned from ${existingIssue.assigneeId}`;
          } else {
            details = `Issue reassigned to ${updatedIssue.assignee.name}`;
          }

          await prisma.auditLog.create({
            data: {
              action: "ISSUE_ASSIGNED",
              details,
              issueId: updatedIssue.id,
              userId: req.user.id,
            },
          });
        }

        // 7. Return response
        return res.status(200).json({
            message: "Issue assignment updated successfully",
            issue: updatedIssue
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
module.exports = { createIssue , getIssues, updateIssue ,deleteIssue , assignIssue};