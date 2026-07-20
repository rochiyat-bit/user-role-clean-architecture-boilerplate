/**
 * PhoneNumber Value Object
 * Ensures phone number format validation
 */

export class PhoneNumber {
  private readonly value: string;

  constructor(phoneNumber: string) {
    this.validate(phoneNumber);
    this.value = this.normalize(phoneNumber);
  }

  private validate(phoneNumber: string): void {
    if (!phoneNumber) {
      throw new Error('Phone number cannot be empty');
    }

    // Remove all non-digit characters for validation
    const digits = phoneNumber.replace(/\D/g, '');

    if (digits.length < 10 || digits.length > 15) {
      throw new Error('Phone number must be between 10 and 15 digits');
    }
  }

  private normalize(phoneNumber: string): string {
    // Keep only digits, spaces, hyphens, parentheses, and plus sign
    return phoneNumber.replace(/[^\d\s\-()+]/g, '').trim();
  }

  getValue(): string {
    return this.value;
  }

  getDigitsOnly(): string {
    return this.value.replace(/\D/g, '');
  }

  equals(other: PhoneNumber): boolean {
    return this.getDigitsOnly() === other.getDigitsOnly();
  }

  toString(): string {
    return this.value;
  }
}
