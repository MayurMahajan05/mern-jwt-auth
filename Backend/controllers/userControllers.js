import userModel from "../models/userModel.js";

// user is already logged in
export const getUserData = async(req , res)=>{
    try {
        const {id:userId} = req.user;
        const user = await userModel.findById(userId)

        if(!user){
            return res.json({success:false , message:"user not found"})
        }

        res.json({
            success:true , 
            userData:{
                name:user.name , 
                isAccountVerified:user.isAccountVerified
            }
        });

    } catch (error) {
        return res.json({success:false , message:error.message})
    }
}