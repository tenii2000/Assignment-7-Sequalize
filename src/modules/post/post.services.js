import { Post } from "../../DB/model/post.model.js"
import { UserModel } from "../../DB/model/user.model.js"
import {Comment} from "../../DB/model/comment.model.js"
import { sequelize } from '../../DB/connection.db.js'
//1. Create new Post (using new instance and save) (Get the post data from the body)
export const createPost = async (inputs) => {
    const post = new Post(inputs)
    await post.save()
    return post

}
//2. Delete a post by its id (Ensure that only the owner of the post can perform this action)
export const deletePost = async (postId,userId) => {
    const post = await Post.findByPk(postId);
    if (!post) {
        throw new Error('Post is not found.')

    }
     if(post.userId!==userId){
         throw new Error('You are not authorized to delete this post')
    }
   
    return await post.destroy()

}
//3. Retrieve all posts, including the details of the user who created each post and the associated comments. (Show
//only for the post the “id, title”, and for user “id, name”, and for the comments “id, content”)

export const getPostsWithDetails = async () => {
    const posts = await Post.findAll({
        attributes: ['id', 'title'],
        include: [
            {
                model: UserModel,
                attributes: ['id', 'name']
            },
            {
                model: Comment,
                attributes: ['id', 'content']
            }
        ]
    });
    
    return posts;
};
//4. Retrieve all posts and count the number of comments associated with each post
export const getPostsWithCommentCount = async () => {
    const posts = await Post.findAll({
        attributes: [
            'id',
            'title',
            'content',
            [sequelize.fn('COUNT', sequelize.col('Comments.id')), 'commentCount']
        ],
        include: [
            {
                model: Comment,
                attributes: [],
                duplicating: false
            }
        ],
        group: ['Post.id']
    });
    
    return posts;
};