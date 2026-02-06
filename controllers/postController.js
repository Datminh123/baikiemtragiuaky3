import Post from '../models/Post.js';

export const createPost = async (req, res) => {
    const newPost = await Post.create({
        userId: req.user._id,
        content: req.body.content
    });
    res.status(201).json(newPost);
};

export const updatePost = async (req, res) => {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    
    post.content = req.body.content || post.content;
    post.updatedAt = Date.now();
    await post.save();
    res.json(post);
};