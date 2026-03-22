import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import Media from '../../models/Media';
import '../types'; // Extend Express Request type

// @desc    Get all media
// @route   GET /api/media
// @access  Private/Admin
export const getMedia = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const type = req.query.type as string;

    const query: any = {};
    if (type && type.startsWith('image/')) {
      query.mimeType = { $regex: type };
    }

    const media = await Media.find(query)
      .populate('uploadedBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Media.countDocuments(query);

    res.json({
      success: true,
      data: media,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get media error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Upload media
// @route   POST /api/media
// @access  Private/Admin
export const uploadMedia = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ success: false, message: 'No file uploaded' });
      return;
    }

    const { originalname, filename, path, mimetype, size } = req.file;

    const media = await Media.create({
      url: `/uploads/media/${filename}`,
      publicId: filename,
      fileName: originalname,
      mimeType: mimetype,
      size: size,
      uploadedBy: req.user,
    });

    res.status(201).json({
      success: true,
      data: media,
    });
  } catch (error) {
    console.error('Upload media error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Delete media
// @route   DELETE /api/media/:id
// @access  Private/Admin
export const deleteMedia = async (req: Request, res: Response): Promise<void> => {
  try {
    const media = await Media.findById(req.params.id);

    if (!media) {
      res.status(404).json({ success: false, message: 'Media not found' });
      return;
    }

    // Delete file from filesystem
    const filePath = path.join(__dirname, '../../public', media.url);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Media.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Media deleted successfully',
    });
  } catch (error) {
    console.error('Delete media error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
