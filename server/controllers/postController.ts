import { Request, Response } from 'express';
import Post from '../../models/Post';
import { validationResult } from 'express-validator';
import '../types'; // Extend Express Request type

// @desc    Get all posts (public)
// @route   GET /api/posts
// @access  Public
export const getPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const category = req.query.category as string;
    const search = req.query.search as string;

    const query: any = { status: 'published' };
    
    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
      ];
    }

    const posts = await Post.find(query)
      .populate('category', 'name slug')
      .populate('author', 'name email')
      .sort({ publishedAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Post.countDocuments(query);

    res.json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get single post by slug (public)
// @route   GET /api/posts/:slug
// @access  Public
export const getPostBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await Post.findOne({ slug: req.params.slug })
      .populate('category', 'name slug description')
      .populate('author', 'name email avatar');

    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    // Increment views
    post.views += 1;
    await post.save();

    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Create post (admin only)
// @route   POST /api/posts
// @access  Private/Admin
export const createPost = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { title, slug, excerpt, content, coverImage, category, status } = req.body;

    const post = await Post.create({
      title,
      slug,
      excerpt,
      content,
      coverImage,
      category,
      author: req.user,
      status: status || 'draft',
      publishedAt: status === 'published' ? new Date() : undefined,
    });

    const createdPost = await Post.findById(post._id)
      .populate('category', 'name slug')
      .populate('author', 'name email');

    res.status(201).json({
      success: true,
      data: createdPost,
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Update post (admin only)
// @route   PUT /api/posts/:id
// @access  Private/Admin
export const updatePost = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, slug, excerpt, content, coverImage, category, status } = req.body;

    let post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    post.title = title || post.title;
    post.slug = slug || post.slug;
    post.excerpt = excerpt || post.excerpt;
    post.content = content || post.content;
    post.coverImage = coverImage || post.coverImage;
    post.category = category || post.category;
    
    if (status && status !== post.status) {
      post.status = status;
      post.publishedAt = status === 'published' ? new Date() : undefined;
    }

    await post.save();

    post = await Post.findById(post._id)
      .populate('category', 'name slug')
      .populate('author', 'name email');

    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete post (admin only)
// @route   DELETE /api/posts/:id
// @access  Private/Admin
export const deletePost = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
