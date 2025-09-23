// Register payload
export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// login payload
export interface LoginPayload {
  email: string;
  password: string;
}
