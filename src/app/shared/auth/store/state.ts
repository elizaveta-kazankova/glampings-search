import { StatusCodes } from 'http-status-codes';

export interface AuthState {
  isAuthenticated: boolean;
  isAuthorizing: boolean;
  errorStatus: StatusCodes | null;
  initialPrivatePage: string | null;
}
