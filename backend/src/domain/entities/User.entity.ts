/**
 * User Entity
 * Represents a user in the system with authentication capabilities
 */

import { Email } from '../value-objects/Email.vo';
import { Password } from '../value-objects/Password.vo';

export interface UserProps {
  id: string;
  email: Email;
  password: Password;
  firstName: string;
  lastName: string;
  isActive: boolean;
  emailVerified: boolean;
  lastLogin: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export class UserEntity {
  private constructor(private props: UserProps) {}

  static create(props: Omit<UserProps, 'id' | 'createdAt' | 'updatedAt'>): UserEntity {
    return new UserEntity({
      ...props,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static reconstitute(props: UserProps): UserEntity {
    return new UserEntity(props);
  }

  // Getters
  get id(): string {
    return this.props.id;
  }

  get email(): Email {
    return this.props.email;
  }

  get password(): Password {
    return this.props.password;
  }

  get firstName(): string {
    return this.props.firstName;
  }

  get lastName(): string {
    return this.props.lastName;
  }

  get fullName(): string {
    return `${this.props.firstName} ${this.props.lastName}`;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get emailVerified(): boolean {
    return this.props.emailVerified;
  }

  get lastLogin(): Date | null {
    return this.props.lastLogin;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  // Business logic methods
  updateProfile(firstName: string, lastName: string): void {
    this.props.firstName = firstName;
    this.props.lastName = lastName;
    this.touch();
  }

  changePassword(newPassword: Password): void {
    this.props.password = newPassword;
    this.touch();
  }

  verifyEmail(): void {
    this.props.emailVerified = true;
    this.touch();
  }

  activate(): void {
    this.props.isActive = true;
    this.touch();
  }

  deactivate(): void {
    this.props.isActive = false;
    this.touch();
  }

  updateLastLogin(): void {
    this.props.lastLogin = new Date();
    this.touch();
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.props.id,
      email: this.props.email.getValue(),
      firstName: this.props.firstName,
      lastName: this.props.lastName,
      fullName: this.fullName,
      isActive: this.props.isActive,
      emailVerified: this.props.emailVerified,
      lastLogin: this.props.lastLogin,
      createdAt: this.props.createdAt,
      updatedAt: this.props.updatedAt,
    };
  }
}
