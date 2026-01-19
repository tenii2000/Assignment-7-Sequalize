import { Router } from 'express'
import {  signup ,createORUpdateUser, getUserByEmail, getUserBy_PK } from './user.service.js';
const router = Router(); 

router.post("/signup", async (req, res) => {
    const result = await signup(req.body)
    return res.status(201).json({ message: "User added successfully", result })
})
router.get('/by-email',async(req,res)=>{
    const result =await getUserByEmail(req.query.email);
    return res.status(200).json({message:"User is Found" , result})
})
router.get('/:id',async(req,res)=>{
    const result =await getUserBy_PK(req.params.id);
    return res.status(201).json({message :"User is Found" ,result})
})
router.put('/:id',async(req,res)=>{
    const result =await createORUpdateUser(req);
    return res.status(201).json({message :"User created or updated successfully"})
})




export default router