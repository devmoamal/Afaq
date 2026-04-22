export type Admin = {
  id: number;
  name: string;
  email: string;
};

export type CreateAdminPayload = {
  name: string;
  email: string;
  password?: string;
};
