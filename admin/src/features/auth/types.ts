export interface LoginResult {
  user: {
    id: number;
    email: string;
    name: string;
  };
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
