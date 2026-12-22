const prisma = require("../config/prisma");

const createProject  =async(req,res)=>{
    try{
        const { name, description } = req.body;
        const { workspaceId } = req.params;

        if(typeof name !== "string" || !name.trim()){
            return res.status(400).json({
                message:"Project name is required"
            })
        }
        const project = await prisma.project.create({
          data: {
            name: name.trim(),
            description: description || null,
            workspaceId,
          },
        });
        return res.status(201).json({
          message: "Project created successfully",
          project,
        });

    }catch(error){
        console.log(error);
        return res.status(500).json({
             message: "Internal server error"
        })
    }
}

const getProjects = async (req, res) => {
    try {
        const { workspaceId } = req.params;

        const projects = await prisma.project.findMany({
            where: {
                workspaceId,
            },
        });
            return res.status(200).json({
            message: "Projects fetched successfully",
            projects
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const updateProject = async (req, res) => {
    try {
        // Get IDs from URL and updated details from request body
        const { workspaceId, projectId } = req.params;
        const { name, description } = req.body;

        // 1. Check whether project belongs to this workspace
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

        // 2. Validate project name
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Project name is required"
            });
        }

        // 3. Update project in database
        const updatedProject = await prisma.project.update({
            where: {
                id: projectId
            },
            data: {
                name: name.trim(),
                description: description !== undefined
                    ? description
                    : existingProject.description
            }
        });

        // 4. Send updated project to client
        return res.status(200).json({
            message: "Project updated successfully",
            project: updatedProject
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const deleteProject = async (req,res)=>{
    try{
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
        const deletedProject = await prisma.project.delete({
            where: {
                id: projectId
            }
        });
          return res.status(200).json({
            message: "Project deleted successfully",
            project: deletedProject,
          });

    }catch(error){
        console.log(error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}
module.exports = { createProject, getProjects ,updateProject ,deleteProject };