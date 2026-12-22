const prisma = require("../config/prisma");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req,res)=>{
    try{
        const {name ,email, password}  = req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                message:"All fields are required"
            })
        }
        const hashedPassword = await bcrypt.hash(password,10)
        const user = await prisma.user.create({
            data:{
                name,email,password: hashedPassword
            },
            select:{
                id:true,
                name:true,
                email:true,
                createdAt:true
            }
        })
        return res.status(201).json({
            message:"User registerd successfully",
            user
        })

    }catch(error){
        console.log(error)
        if(error.code==="P2002"){
            return res.status(409).json({
                email:"Email is already registerd"
            })
        }
        return res.status(500).json({
            message:"Internal server error"
        })
    }

}

const login = async(req,res)=>{
    try{
     const {email ,password} = req.body;
     if(!email || !password){
        return res.status(400).json({
            message:"Email and password are required"
        })
     }
     const user = await prisma.user.findUnique({
        where:{
            email:email
        }
     })
     if(!user){
        return res.status(400).json({
            message: "Invalid email or password"
        })
     }
     const isPasswordValid = await bcrypt.compare(
        password,
        user.password

     )
     if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password"
        })
     }
     const token = jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
);
     return res.status(200).json({
        message:"Login Successfully",
        token,
        user:{
            id:user.id,
            name:user.name,
            email:user.email
        }
     })
    }catch(error){
        console.log(error);
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}
module.exports = { register, login };