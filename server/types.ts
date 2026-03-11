import { Request } from 'express';

// Extend Express Request to include user property
declare global {
  namespace Express {
    interface Request {
      user?: string; // User ID from JWT token
    }
  }
}

export {};
