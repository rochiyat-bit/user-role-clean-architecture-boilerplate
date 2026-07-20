/**
 * Authentication Controller
 * Handles HTTP requests for authentication operations
 */

import { Request, Response, NextFunction } from 'express';
import { LoginUseCase } from '../../../application/use-cases/auth/LoginUseCase';
import { LoginRequestDTO } from '../../../application/dto/auth/LoginDTO';

export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const loginRequest: LoginRequestDTO = req.body;
      const ipAddress = req.ip || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'];

      const result = await this.loginUseCase.execute(loginRequest, ipAddress, userAgent);

      res.status(200).json({
        success: true,
        data: result,
        message: 'Login successful',
      });
    } catch (error: any) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Implement logout logic (invalidate refresh token)
      res.status(200).json({
        success: true,
        message: 'Logout successful',
      });
    } catch (error: any) {
      next(error);
    }
  };

  refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Implement refresh token logic
      res.status(200).json({
        success: true,
        message: 'Token refreshed',
      });
    } catch (error: any) {
      next(error);
    }
  };
}
