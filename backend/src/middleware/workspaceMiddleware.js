const prisma=  require("../config/prisma")

const workspaceMiddleware  = async(req,res,next)=>{
    try{
        const workspaceId =  req.params.workspaceId;

        const membership = await prisma.workspaceMember.findUnique({
          where: {
            userId_workspaceId: {
              userId: req.user.id,
              workspaceId,
            },
          },
        }); 
        if(!membership){
            return res.status(403).json({
                message:"You are not a member of this workspace"
            })
        }
        req.workspaceMember =membership;
        next();

    }catch(error){
        console.log(error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

module.exports = workspaceMiddleware;