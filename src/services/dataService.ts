import type { Book } from "../types/book";
import type { User, UserWithPassword } from "../types/user";
import usersData from "../data/users.json";
import booksData from "../data/books.json";

const KEYS = {
  USERS: "lm_users",
  CURRENT_USER: "lm_current_user",
  BOOKS: "lm_books",
  INITIALIZED: "lm_initialized",
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// Khởi tạo dữ liệu từ file JSON nếu chưa có trong localStorage
function initializeData() {
  const initialized = localStorage.getItem(KEYS.INITIALIZED);
  if (initialized === "true") return;

  // Import dữ liệu từ file JSON vào localStorage
  localStorage.setItem(KEYS.USERS, JSON.stringify(usersData as UserWithPassword[]));
  localStorage.setItem(KEYS.BOOKS, JSON.stringify(booksData as Book[]));
  localStorage.setItem(KEYS.INITIALIZED, "true");
}

// Khởi tạo khi import module
initializeData();

// Users
export function getUsers(): UserWithPassword[] {
  const data = safeParse<UserWithPassword[]>(localStorage.getItem(KEYS.USERS), []);
  // Nếu localStorage trống, trả về dữ liệu từ file JSON
  if (data.length === 0) {
    return usersData as UserWithPassword[];
  }
  return data;
}

export function setUsers(users: UserWithPassword[]) {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

// Current User
export function getCurrentUser() {
  return safeParse(localStorage.getItem(KEYS.CURRENT_USER), null);
}

export function setCurrentUser(user: User) {
  localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
}

export function clearCurrentUser() {
  localStorage.removeItem(KEYS.CURRENT_USER);
}

// Books
export function getBooks(): Book[] {
  const data = safeParse<Book[]>(localStorage.getItem(KEYS.BOOKS), []);
  // Nếu localStorage trống, trả về dữ liệu từ file JSON
  if (data.length === 0) {
    return booksData as Book[];
  }
  return data;
}

export function setBooks(books: Book[]) {
  localStorage.setItem(KEYS.BOOKS, JSON.stringify(books));
}

// Reset về dữ liệu mẫu từ file JSON
export function resetToInitialData() {
  localStorage.setItem(KEYS.USERS, JSON.stringify(usersData as UserWithPassword[]));
  localStorage.setItem(KEYS.BOOKS, JSON.stringify(booksData as Book[]));
  clearCurrentUser();
}

