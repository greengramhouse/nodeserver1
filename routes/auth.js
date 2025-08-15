import express from "express"
const router = express.Router()

//Endpoint url http://localhost:8000/auth/register
router.post('/register',(req,res)=>{
    res.json({message: "register success"})
})


export default router