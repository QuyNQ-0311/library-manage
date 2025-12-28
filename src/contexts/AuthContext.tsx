import React, { createContext, useContext, useMemo, useState } from "react";
import type { User, UserWithPassword } from "../types/user";
import {
  getUsers,
  setUsers,
  getCurrentUser,
  setCurrentUser,
  clearCurrentUser,
} from "../services/dataService";

type RegisterInput = { name: string; email: string; password: string };
type LoginInput = { email: string; password: string };

type AuthContextValue = {
  user: User | null;
  register: (input: RegisterInput) => void;
  login: (input: LoginInput) => void;
  logout: () => void;
  updateProfile: (updatedUser: User) => void;
  updatePassword: (currentPassword: string, newPassword: string) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

function toSafeUser(u: UserWithPassword): User {
  // loại password khi lưu current user
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password, ...safe } = u;
  return safe;
}

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => getCurrentUser());

  const register = ({ name, email, password }: RegisterInput) => {
    const users = getUsers();
    const existed = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existed) throw new Error("Email đã tồn tại");

    const newUser: UserWithPassword = {
      id: crypto.randomUUID(),
      name,
      email,
      password, // demo thôi; thực tế hash + backend
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      role: "user",
      createdAt: new Date().toISOString(),
    };

    setUsers([newUser, ...users]);
    const safe = toSafeUser(newUser);
    setCurrentUser(safe);
    setUser(safe);
  };

  const login = ({ email, password }: LoginInput) => {
    const users = getUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) throw new Error("Sai email hoặc mật khẩu");

    const safe = toSafeUser(found);
    setCurrentUser(safe);
    setUser(safe);
  };

  const logout = () => {
    clearCurrentUser();
    setUser(null);
  };

  const updateProfile = (updatedUser: User) => {
    if (!user) throw new Error("Chưa đăng nhập");

    const users = getUsers();
    const userIndex = users.findIndex((u) => u.id === user.id);
    if (userIndex === -1) throw new Error("Không tìm thấy user");

    // Cập nhật user trong danh sách users
    const updatedUsers = [...users];
    updatedUsers[userIndex] = {
      ...updatedUsers[userIndex],
      ...updatedUser,
    };
    setUsers(updatedUsers);

    // Cập nhật current user
    const safe = toSafeUser(updatedUsers[userIndex]);
    setCurrentUser(safe);
    setUser(safe);
  };

  const updatePassword = (currentPassword: string, newPassword: string) => {
    if (!user) throw new Error("Chưa đăng nhập");

    const users = getUsers();
    const foundUser = users.find((u) => u.id === user.id);
    if (!foundUser) throw new Error("Không tìm thấy user");

    if (foundUser.password !== currentPassword) {
      throw new Error("Mật khẩu hiện tại không đúng");
    }

    // Cập nhật password trong danh sách users
    const updatedUsers = users.map((u) =>
      u.id === user.id ? { ...u, password: newPassword } : u
    );
    setUsers(updatedUsers);
  };

  const value = useMemo<AuthContextValue>(
    () => ({ user, register, login, logout, updateProfile, updatePassword }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

