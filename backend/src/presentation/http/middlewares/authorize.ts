/**
 * Authorization Middleware
 * Checks if user has required permission for resource:action
 */

import { Response, NextFunction } from 'express';
import { AuthRequest } from './authenticate';
import { IRoleRepository } from '../../../domain/interfaces/repositories/IRoleRepository';

export const authorize = (resource: string, action: string, roleRepository: IRoleRepository) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required',
        });
      }

      const { roleId } = req.user;

      if (!roleId) {
        return res.status(403).json({
          success: false,
          message: 'No role assigned',
        });
      }

      // Check if role has the required permission
      const hasPermission = await roleRepository.hasPermission(roleId, resource, action);

      if (!hasPermission) {
        return res.status(403).json({
          success: false,
          message: 'Insufficient permissions',
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Authorization check failed',
      });
    }
  };
};
