import type { Book } from "../types/book";
import type { User, UserWithPassword } from "../types/user";

const KEYS = {
  USERS: "lm_users",
  CURRENT_USER: "lm_current_user",
  BOOKS: "lm_books",
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getUsers(): UserWithPassword[] {
  return safeParse<UserWithPassword[]>(localStorage.getItem(KEYS.USERS), []);
}
export function setUsers(users: UserWithPassword[]) {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

export function getCurrentUser(): User | null {
  return safeParse<User | null>(localStorage.getItem(KEYS.CURRENT_USER), null);
}
export function setCurrentUser(user: User) {
  localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
}
export function clearCurrentUser() {
  localStorage.removeItem(KEYS.CURRENT_USER);
}

export function getBooks(): Book[] {
  return safeParse<Book[]>(localStorage.getItem(KEYS.BOOKS), []);
}
export function setBooks(books: Book[]) {
  localStorage.setItem(KEYS.BOOKS, JSON.stringify(books));
}
