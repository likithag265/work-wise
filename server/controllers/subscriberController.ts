import { Request, Response } from 'express';
import Subscriber from '../../models/Subscriber';
import { validationResult } from 'express-validator';

// @desc    Get all subscribers
// @route   GET /api/subscribers
// @access  Private/Admin
export const getSubscribers = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const status = req.query.status as string;

    const query: any = {};
    if (status === 'active') query.isActive = true;
    if (status === 'unsubscribed') query.isActive = false;

    const subscribers = await Subscriber.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Subscriber.countDocuments(query);

    res.json({
      success: true,
      data: subscribers,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get subscribers error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Create subscriber (public for newsletter signup)
// @route   POST /api/subscribers
// @access  Public
export const createSubscriber = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const { email } = req.body;

    // Check if subscriber already exists
    let subscriber = await Subscriber.findOne({ email });

    if (subscriber) {
      // Reactivate if unsubscribed
      if (!subscriber.isActive) {
        subscriber.isActive = true;
        subscriber.unsubscribedAt = undefined;
        await subscriber.save();
      }
      
      res.json({
        success: true,
        message: 'Subscription updated successfully',
        data: subscriber,
      });
      return;
    }

    subscriber = await Subscriber.create({ email });

    res.status(201).json({
      success: true,
      data: subscriber,
    });
  } catch (error) {
    console.error('Create subscriber error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete subscriber
// @route   DELETE /api/subscribers/:id
// @access  Private/Admin
export const deleteSubscriber = async (req: Request, res: Response): Promise<void> => {
  try {
    const subscriber = await Subscriber.findByIdAndDelete(req.params.id);

    if (!subscriber) {
      res.status(404).json({ success: false, message: 'Subscriber not found' });
      return;
    }

    res.json({
      success: true,
      message: 'Subscriber deleted successfully',
    });
  } catch (error) {
    console.error('Delete subscriber error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Unsubscribe
// @route   POST /api/subscribers/unsubscribe
// @access  Public
export const unsubscribe = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;

    const subscriber = await Subscriber.findOne({ email });

    if (!subscriber) {
      res.status(404).json({ success: false, message: 'Subscriber not found' });
      return;
    }

    subscriber.isActive = false;
    subscriber.unsubscribedAt = new Date();
    await subscriber.save();

    res.json({
      success: true,
      message: 'Successfully unsubscribed',
    });
  } catch (error) {
    console.error('Unsubscribe error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Export subscribers
// @route   GET /api/subscribers/export
// @access  Private/Admin
export const exportSubscribers = async (req: Request, res: Response): Promise<void> => {
  try {
    const subscribers = await Subscriber.find({ isActive: true }).select('email createdAt');

    const csvContent = [
      ['Email', 'Subscribed At'],
      ...subscribers.map(s => [s.email, s.createdAt.toISOString()])
    ].map(row => row.join(',')).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=subscribers.csv');
    
    res.send(csvContent);
  } catch (error) {
    console.error('Export subscribers error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
