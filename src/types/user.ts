export type Role = "user" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: Role;
  createdAt: string;
};

export type UserWithPassword = User & { password: string };

