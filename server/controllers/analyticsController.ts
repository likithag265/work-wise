import { Request, Response } from 'express';
import Post from '../../models/Post';
import Category from '../../models/Category';
import Message from '../../models/Message';
import Subscriber from '../../models/Subscriber';
import User from '../../models/User';

// @desc    Get dashboard analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
export const getAnalytics = async (req: Request, res: Response): Promise<void> => {
  try {
    // Get counts
    const totalPosts = await Post.countDocuments();
    const publishedPosts = await Post.countDocuments({ status: 'published' });
    const draftPosts = await Post.countDocuments({ status: 'draft' });
    const totalCategories = await Category.countDocuments();
    const totalMessages = await Message.countDocuments();
    const totalSubscribers = await Subscriber.countDocuments({ isActive: true });
    const totalAdmins = await User.countDocuments({ role: 'admin' });

    // Get total views
    const postsWithViews = await Post.find().select('views');
    const totalViews = postsWithViews.reduce((sum, post) => sum + post.views, 0);

    // Get recent posts
    const recentPosts = await Post.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('category', 'name')
      .populate('author', 'name');

    // Get top posts by views
    const topPosts = await Post.find({ status: 'published' })
      .sort({ views: -1 })
      .limit(5)
      .populate('category', 'name');

    // Get messages by status
    const newMessages = await Message.countDocuments({ status: 'new' });
    const readMessages = await Message.countDocuments({ status: 'read' });

    res.json({
      success: true,
      data: {
        overview: {
          totalPosts,
          publishedPosts,
          draftPosts,
          totalCategories,
          totalMessages,
          totalSubscribers,
          totalAdmins,
          totalViews,
        },
        recentPosts,
        topPosts,
        messagesStats: {
          new: newMessages,
          read: readMessages,
          total: totalMessages,
        },
      },
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
