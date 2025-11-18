/**
 * Employee Entity
 * Represents an employee with their professional details
 */

import { PhoneNumber } from '../value-objects/PhoneNumber.vo';

export enum EmployeeStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ON_LEAVE = 'ON_LEAVE',
  TERMINATED = 'TERMINATED',
}

export interface EmployeeProps {
  id: string;
  userId: string;
  employeeCode: string;
  department: string;
  position: string;
  phoneNumber: PhoneNumber | null;
  dateOfBirth: Date | null;
  joinDate: Date;
  address: string | null;
  city: string | null;
  country: string | null;
  postalCode: string | null;
  profilePhoto: string | null;
  salary: number | null;
  managerId: string | null;
  roleId: string | null;
  status: EmployeeStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class EmployeeEntity {
  private constructor(private props: EmployeeProps) {}

  static create(props: Omit<EmployeeProps, 'id' | 'createdAt' | 'updatedAt'>): EmployeeEntity {
    return new EmployeeEntity({
      ...props,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  static reconstitute(props: EmployeeProps): EmployeeEntity {
    return new EmployeeEntity(props);
  }

  // Getters
  get id(): string {
    return this.props.id;
  }

  get userId(): string {
    return this.props.userId;
  }

  get employeeCode(): string {
    return this.props.employeeCode;
  }

  get department(): string {
    return this.props.department;
  }

  get position(): string {
    return this.props.position;
  }

  get phoneNumber(): PhoneNumber | null {
    return this.props.phoneNumber;
  }

  get dateOfBirth(): Date | null {
    return this.props.dateOfBirth;
  }

  get joinDate(): Date {
    return this.props.joinDate;
  }

  get address(): string | null {
    return this.props.address;
  }

  get city(): string | null {
    return this.props.city;
  }

  get country(): string | null {
    return this.props.country;
  }

  get postalCode(): string | null {
    return this.props.postalCode;
  }

  get profilePhoto(): string | null {
    return this.props.profilePhoto;
  }

  get salary(): number | null {
    return this.props.salary;
  }

  get managerId(): string | null {
    return this.props.managerId;
  }

  get roleId(): string | null {
    return this.props.roleId;
  }

  get status(): EmployeeStatus {
    return this.props.status;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  // Business logic methods
  updateProfile(data: Partial<Omit<EmployeeProps, 'id' | 'userId' | 'employeeCode' | 'createdAt' | 'updatedAt'>>): void {
    Object.assign(this.props, data);
    this.touch();
  }

  assignRole(roleId: string): void {
    this.props.roleId = roleId;
    this.touch();
  }

  assignManager(managerId: string): void {
    if (managerId === this.props.id) {
      throw new Error('Employee cannot be their own manager');
    }
    this.props.managerId = managerId;
    this.touch();
  }

  promote(newPosition: string, newSalary?: number): void {
    this.props.position = newPosition;
    if (newSalary !== undefined) {
      this.props.salary = newSalary;
    }
    this.touch();
  }

  activate(): void {
    this.props.status = EmployeeStatus.ACTIVE;
    this.touch();
  }

  deactivate(): void {
    this.props.status = EmployeeStatus.INACTIVE;
    this.touch();
  }

  setOnLeave(): void {
    this.props.status = EmployeeStatus.ON_LEAVE;
    this.touch();
  }

  terminate(): void {
    this.props.status = EmployeeStatus.TERMINATED;
    this.touch();
  }

  isActive(): boolean {
    return this.props.status === EmployeeStatus.ACTIVE;
  }

  hasManager(): boolean {
    return this.props.managerId !== null;
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.props.id,
      userId: this.props.userId,
      employeeCode: this.props.employeeCode,
      department: this.props.department,
      position: this.props.position,
      phoneNumber: this.props.phoneNumber?.getValue() || null,
      dateOfBirth: this.props.dateOfBirth,
      joinDate: this.props.joinDate,
      address: this.props.address,
      city: this.props.city,
      country: this.props.country,
      postalCode: this.props.postalCode,
      profilePhoto: this.props.profilePhoto,
      salary: this.props.salary,
      managerId: this.props.managerId,
      roleId: this.props.roleId,
      status: this.props.status,
      createdAt: this.props.createdAt,
      updatedAt: this.props.updatedAt,
    };
  }
}
