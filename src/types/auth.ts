export type AccountStatus =
  | 'ACTIVE'
  | 'DEACTIVATED'
  | 'SUSPENDED'
  | 'PENDING_DELETION';

export type AuthCredentials = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: string;
  email: string;
  roles: string[];
};

export type SignupResponse = {
  id: string;
  email: string;
  accountStatus: AccountStatus;
  createdAt: string;
};

export type CsrfResponse = {
  headerName: string;
  token: string;
};

export type ApiErrorResponse = {
  timestamp: string;
  status: number;
  code: string;
  message: string;
  fieldErrors: Record<string, string[]>;
};