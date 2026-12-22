const prisma = require("../config/prisma");

const createBoard = async (req, res) => {
    try {
        const { name } = req.body;
        const { workspaceId, projectId } = req.params;
        
        const existingProject  = await prisma.project.findFirst({
            where:{
                id:projectId,workspaceId
            }
        })
        if(!existingProject){
            return res.status(404).json({
                message:"Project not found in this workspace"
            })
        }
        if (typeof name !== "string" || !name.trim()) {
             return res.status(400).json({
                 message: "Board name is required"
             });
         }

         const board = await prisma.board.create({
           data: {
             name: name.trim(),
             projectId,
           },
         });
        
         return res.status(201).json({
            message:"Board created successfully",
            board
         })
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
const getBoards = async (req, res) => {
    try {
        const { workspaceId, projectId } = req.params;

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
        const boards = await prisma.board.findMany({
          where: {
            projectId,
          },
        });
        return res.status(200).json({
          message: "Boards fetched successfully",
          boards,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const updateBoard = async (req, res) => {
    try {
        const { workspaceId, projectId, boardId } = req.params;
        const { name } = req.body;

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

        // 3. Validate board name
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Board name is required"
            });
        }

        // 4. Update board
        const updatedBoard = await prisma.board.update({
            where: {
                id: boardId
            },
            data: {
                name: name.trim()
            }
        });

        // 5. Return updated board
        return res.status(200).json({
            message: "Board updated successfully",
            board: updatedBoard
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const deleteBoard  =async (req,res)=>{
    try{
        const { workspaceId, projectId, boardId } = req.params;

        const existingProject = await prisma.project.findFirst({
            where:{
                id:projectId,workspaceId

            }
        })
        if(!existingProject){
            return res.status(404).json({
                message:"Project not found in this workspace"
            })
        }
        const existingBoard = await prisma.board.findFirst({
            where:{
                id:boardId,projectId
            }

        })
        if(!existingBoard){
            return res.status(404).json({
                message:"Board not found in this project"
            })
        }
        const deletedBoard = await prisma.board.delete({
          where: {
            id: boardId,
          },
        });
        return res.status(200).json({
          message: "Board deleted successfully",
          board: deletedBoard,
        });

    }catch(error){
        console.log(error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

module.exports = { createBoard ,getBoards,updateBoard, deleteBoard };