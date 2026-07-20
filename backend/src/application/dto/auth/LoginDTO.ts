/**
 * Login Data Transfer Objects
 */

export interface LoginRequestDTO {
  email: string;
  password: string;
}

export interface LoginResponseDTO {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
  };
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
  employee?: {
    id: string;
    employeeCode: string;
    department: string;
    position: string;
    role?: {
      id: string;
      name: string;
      level: number;
    };
  };
}

export interface RefreshTokenRequestDTO {
  refreshToken: string;
}

export interface RefreshTokenResponseDTO {
  accessToken: string;
  refreshToken: string;
}
