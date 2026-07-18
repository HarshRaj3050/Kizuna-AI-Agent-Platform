export const getCurrentUser = (req, res)=>{
    try{
        return res.status(200).json(req.user)
    }catch(error){
        return res.status(500).json({message: `gateway user controller error: ${error}`})
    }
}