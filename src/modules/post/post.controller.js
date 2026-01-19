import { Router } from "express";
import { createPost, deletePost, getPostsWithDetails,getPostsWithCommentCount } from "./post.services.js";
const router =Router();
router.post('/',async(req,res,next)=>{
    const result = await createPost(req.body)
    return res.status(201).json({massage:'Post created successfully' , result})

})
router.get('/details',async(req,res)=>{
    const result =await getPostsWithDetails()
    return res.json({message:"Posts Details" ,result})
})
router.get('/comment-count',async(req,res)=>{
    const result =await getPostsWithCommentCount();
    return res.json(result)

})
router.delete('/:postId',async (req,res)=>{
    const {postId}=req.params;
    const {userId}=req.body ||null
    await deletePost(postId,userId);
    return res.json({message:"Post deleted"})

})

export default router;