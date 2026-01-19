import { Comment, UserModel, Post } from '../../DB/model/index.js';
import { Op } from 'sequelize';


export const createBulkComments = async (commentsData) => {

    if (!commentsData) {
        throw new Error("There are not comments");

    }
    if (!Array.isArray(commentsData) || commentsData.length === 0) {
        throw new Error(" data is not an array");
    }
    const comments = await Comment.bulkCreate(commentsData);
    return comments;
};

//2
export const updateComment = async (commentId, userId, content) => {

    if (!userId) {
        throw new Error('userId is required');
    }

    if (!content) {
        throw new Error('content is required');
    }
    const comment = await Comment.findByPk(commentId);

    if (!comment) {
        throw new Error('Comment not found');
    }

    if (comment.userId !== parseInt(userId)) {
        throw new Error('You are not authorized to update this comment');
    }

    comment.content = content;
    await comment.save();

    return comment;
};
3//find a comment for a specific post, user, and content. If the comment exists, return it, otherwise, create a new
//comment with the given details.
export const findOrCreateComments=async(commentData)=>{

    const {userId , postId , content}=commentData;
    const [comment, created] = await Comment.findOrCreate({
        where: {
            postId: postId,
            userId: userId,
            content: content
        },
        defaults: commentData
    });
    
    return { comment, created };
};
4//Retrieve all comments that contain a specific word in their content and return the number of comments matched
//(use find and count)
export const getCommentsByWord=async(inputs)=>{
    const {word}=inputs;
     const result = await Comment.findAndCountAll({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    });
    
    return {
        count: result.count,
        comments: result.rows
    };
};
//5. Retrieve the 3 most recent comments for a specific post, ordered by creation date
export const getNewestCommentsForPost = async (postId) => {
    const comments = await Comment.findAll({
        where: { postId },
        order: [['createdAt', 'DESC']],
        limit: 3
    });
    
    return comments;
};
//6. Get Specific Comment By PK with User and Post Information.
export const getCommentDetails = async (id) => {
    const comment = await Comment.findByPk(id, {
        include: [
            {
                model: UserModel,
                attributes: ['id', 'name', 'email']
            },
            {
                model: Post,
                attributes: ['id', 'title', 'content']
            }
        ]
    });
   
    
    return comment;
};

