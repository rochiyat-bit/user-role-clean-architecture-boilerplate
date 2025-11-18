/**
 * Registration Data Transfer Objects
 */

export interface RegisterRequestDTO {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterResponseDTO {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
  message: string;
}
