/**
 * Authentication Middleware
 * Verifies JWT token and attaches user info to request
 */

import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../../../application/services/AuthService';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    roleId?: string;
  };
}

export const authenticate = (authService: AuthService) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          message: 'Authentication token required',
        });
      }

      const token = authHeader.substring(7);
      const payload = authService.verifyAccessToken(token);

      if (!payload) {
        return res.status(401).json({
          success: false,
          message: 'Invalid or expired token',
        });
      }

      req.user = payload;
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Authentication failed',
      });
    }
  };
};
