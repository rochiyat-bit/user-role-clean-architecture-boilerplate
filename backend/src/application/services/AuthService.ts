/**
 * Authentication Service Implementation
 * Handles JWT token generation and password hashing
 */

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { IAuthService, TokenPair, TokenPayload } from '../../domain/interfaces/services/IAuthService';

export class AuthService implements IAuthService {
  constructor(
    private readonly jwtAccessSecret: string,
    private readonly jwtRefreshSecret: string,
    private readonly jwtAccessExpiry: string,
    private readonly jwtRefreshExpiry: string,
    private readonly bcryptRounds: number = 12
  ) {}

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, this.bcryptRounds);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  generateAccessToken(payload: TokenPayload): string {
    return jwt.sign(payload, this.jwtAccessSecret, {
      expiresIn: this.jwtAccessExpiry,
    });
  }

  generateRefreshToken(payload: TokenPayload): string {
    return jwt.sign(payload, this.jwtRefreshSecret, {
      expiresIn: this.jwtRefreshExpiry,
    });
  }

  verifyAccessToken(token: string): TokenPayload | null {
    try {
      return jwt.verify(token, this.jwtAccessSecret) as TokenPayload;
    } catch (error) {
      return null;
    }
  }

  verifyRefreshToken(token: string): TokenPayload | null {
    try {
      return jwt.verify(token, this.jwtRefreshSecret) as TokenPayload;
    } catch (error) {
      return null;
    }
  }

  generateTokenPair(payload: TokenPayload): TokenPair {
    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload),
    };
  }
}
