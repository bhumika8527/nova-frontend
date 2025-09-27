import sql from "../configs/db.js";



export const getUserCreations = async (req,res)=>{
    try{
        //maybehere
      const {userId} = req.auth();
  const creations =   await sql `SELECT * FROM creations WHERE user_id = ${userId} ORDER BY created_at DESC `;

    } 
    catch(error){
        res.json({success:false , message :error.message});

    }
}