export interface User {
  message: string;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  userImg: string;
  jobRole: string;
  department: string;
  address: string;
  createdOn: string;
}

export interface SessionData {
  token: string;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  jobRole: string;
  expiresAt: number;
}

export interface AuthContextType {
  user: User | null;
  login: (userAuthData: SessionData) => void;
  logout: () => void;
  isLoading?: boolean;
  error: string;
}

export interface LoginUserInput {
  email: string;
  password: string;
}

export interface RegisterUserInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: string;
  jobRole: string;
  department: string;
  address: string;
}
