const prisma = require("../config/prisma");

const createWorkspace = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Workspace name is required"
            });
        }

        const workspace = await prisma.$transaction(async (tx) => {
            const newWorkspace = await tx.workspace.create({
                data: {
                    name
                }
            });

            await tx.workspaceMember.create({
                data: {
                    userId: req.user.id,
                    workspaceId: newWorkspace.id,
                    role: "OWNER"
                }
            });

            return newWorkspace;
        });

        return res.status(201).json({
            message: "Workspace created successfully",
            workspace
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


const getWorkspaces = async(req,res)=>{
    try{
        const memberships = await prisma.workspaceMember.findMany({
            where:{
                userId: req.user.id
            },
            include:{
                workspace:true
            }
        })
        return res.status(200).json({
            message:"Workspaces fetched successfully",
            workspaces:memberships
        })

    }catch(error){
        console.log(error)
        return res.status(400).json({
            message:"Internal server error"
        })
    }
}

const getWorkspaceMembers  = async(req,res)=>{
    try{
        const { workspaceId } = req.params;
        const members = await prisma.workspaceMember.findMany({
          where: {
            workspaceId,
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        });
        return res.status(200).json({
          message: "Workspace members fetched successfully",
          members,
        });

    }catch(error){
        console.log(error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

const addWorkspaceMember  = async(req,res)=>{
    try{
        const { workspaceId } = req.params;
        const { userId } = req.body || {};
        if (typeof userId !== "string" || !userId.trim()) {
          return res.status(400).json({
            message: "Valid userId is required",
          });
        }
        const existingUser = await prisma.user.findUnique({
          where: {
            id: userId,
          },
        });
        if (!existingUser) {
          return res.status(404).json({
            message: "User not found",
          });
        }
        const existingMember = await prisma.workspaceMember.findFirst({
          where: {
            userId: userId.trim(),
            workspaceId,
          },
        });
        if (existingMember) {
          return res.status(409).json({
            message: "User is already a member of this workspace",
          });
        }
        const member = await prisma.workspaceMember.create({
          data: {
            userId: userId.trim(),
            workspaceId,
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        });
        return res.status(201).json({
          message: "Workspace member added successfully",
          member,
        });
    }catch(error){
        console.log(error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}
module.exports = { createWorkspace, getWorkspaces, getWorkspaceMembers ,addWorkspaceMember };