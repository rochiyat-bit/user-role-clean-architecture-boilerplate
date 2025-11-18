/**
 * User Repository Interface
 * Defines the contract for user data persistence operations
 */

import { UserEntity } from '../../entities/User.entity';
import { Email } from '../../value-objects/Email.vo';

export interface IUserRepository {
  findById(id: string): Promise<UserEntity | null>;
  findByEmail(email: Email): Promise<UserEntity | null>;
  findAll(options?: FindAllOptions): Promise<{ users: UserEntity[]; total: number }>;
  create(user: UserEntity): Promise<UserEntity>;
  update(user: UserEntity): Promise<UserEntity>;
  delete(id: string): Promise<void>;
  exists(email: Email): Promise<boolean>;
}

export interface FindAllOptions {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
