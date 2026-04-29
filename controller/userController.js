import user from "../model/user.js";
import bcrypt from 'bcrypt';


export const add=async(req,res)=>{
    try{
        const {name,email,address}=req.body;

        const exstUsr=await user.findOne({email})
        if(exstUsr){
            return res.json({message:"Email already taken"})
        }
        await user.create({
            name,
            email,
            address
        })

    }
    catch{
        return res.json({message:"error in signup"})
    }
}


export const getUser=async(req,res)=>{
    try{
        const userData=await user.find();
        return res.json(userData)
        return res.json({message:"data fetched.."})
    }
    catch{
        return res.json({message:"No Data fetched"})
    }
}


export const getUserById=async(req,res)=>{
    try{
        const id=req.params.id;
        const extUsr=await user.findById(id)
        if(!extUsr){
            return res.json({message:"user not found"})
        }
        return res.json(extUsr)
    }
    catch{
        return res.json({message:"error"})
    }
}

export const update=async(req,res)=>{
    try{
         const id=req.params.id;
        const extUsr=await user.findById(id)
        if(!extUsr){
            return res.json({message:"user not found"})
        }
        const updateUser=await user.findByIdAndUpdate(id,req.body,{
            new:true
        })
        return res.json({message:"user updated"})
    }
    catch{
          return res.json({message:"error"})
    }
}

export const deleteUser=async(req,res)=>{
        try{
                const id=req.params.id;
                const extsUsr=await user.findByIdAndDelete(id)
                return res.json({message:"user Deleted"})
        }
        catch{
             return res.json({message:"error"})
        }
}