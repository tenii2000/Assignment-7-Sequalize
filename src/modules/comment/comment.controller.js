import {Router} from 'express'
import {createBulkComments,findOrCreateComments,getCommentDetails,getCommentsByWord,getNewestCommentsForPost,updateComment} from './comment.services.js'
const router=Router();
router.post('/',async(req,res,next)=>{
    const {comments}=req.body
    const result=await createBulkComments(comments);
    return res.status(201).json({message:" comments Created ",result})
})
router.patch('/:commentId', async(req,res)=>{
    const {commentId}=req.params;
    const {userId , content}=req.body;
    const result =await updateComment(commentId,userId,content);
    return res.json({message:"comment updated" ,result})
})
router.post('/find-or-create',async(req,res)=>{
    const result = await findOrCreateComments(req.body);
    return res.status(201).json({result})
})
router.get('/search',async(req,res)=>{
    const result =await getCommentsByWord(req.query);
    return res.json({result})
})
router.get('/newest/:postId',async(req,res)=>{
    const {postId}=req.params
    const result=await getNewestCommentsForPost(postId);
    if(!result){
        return res.status(404).json({message:"there are no comments"})
    }
      return res.json({result})
    
})
router.get('/details/:id',async(req,res)=>{
    const {id}=req.params
    const result=await getCommentDetails(id);
    if(!result){
        return res.status(404).json({message:"comment is not found"})
    }
      return res.json({result})

})


export default router;