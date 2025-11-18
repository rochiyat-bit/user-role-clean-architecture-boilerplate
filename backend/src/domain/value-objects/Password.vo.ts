/**
 * Password Value Object
 * Ensures password strength validation
 */

export class Password {
  private readonly value: string;
  private readonly minLength: number = 8;

  constructor(password: string, skipValidation: boolean = false) {
    if (!skipValidation) {
      this.validate(password);
    }
    this.value = password;
  }

  private validate(password: string): void {
    if (!password) {
      throw new Error('Password cannot be empty');
    }

    if (password.length < this.minLength) {
      throw new Error(`Password must be at least ${this.minLength} characters long`);
    }

    // At least one uppercase letter
    if (!/[A-Z]/.test(password)) {
      throw new Error('Password must contain at least one uppercase letter');
    }

    // At least one lowercase letter
    if (!/[a-z]/.test(password)) {
      throw new Error('Password must contain at least one lowercase letter');
    }

    // At least one number
    if (!/\d/.test(password)) {
      throw new Error('Password must contain at least one number');
    }

    // At least one special character
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      throw new Error('Password must contain at least one special character');
    }
  }

  getValue(): string {
    return this.value;
  }

  /**
   * Create a Password instance for already hashed passwords
   * Used when retrieving from database
   */
  static createHashed(hashedPassword: string): Password {
    return new Password(hashedPassword, true);
  }
}
