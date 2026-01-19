

export * from './user.model.js'
export * from './post.model.js'
export * from './comment.model.js'

import { UserModel } from './user.model.js';
import { Post } from './post.model.js';
import { Comment } from './comment.model.js';

UserModel.hasMany(Post, {
    foreignKey: {
        name: 'userId',
        allowNull: false  
    },
    onDelete: 'CASCADE',  
    onUpdate: 'CASCADE'
});

// Each Post belongs to one User
Post.belongsTo(UserModel, {
    foreignKey: {
        name: 'userId',
        allowNull: false
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});


UserModel.hasMany(Comment, {
    foreignKey: {
        name: 'userId',
        allowNull: false  
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});

Comment.belongsTo(UserModel, {
    foreignKey: {
        name: 'userId',
        allowNull: false
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});



Post.hasMany(Comment, {
    foreignKey: {
        name: 'postId',
        allowNull: false  
    },
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE'
});


Comment.belongsTo(Post, {
    foreignKey: {
        name: 'postId',
        allowNull: false
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});


export { UserModel, Post, Comment };
