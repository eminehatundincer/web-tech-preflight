import { client } from "./client";
import type { User } from "../types/user";

export async function register(name: string, email: string, password: string) {
  const res = await client.post<User>("/auth/register", { name, email, password });
  return res.data;
}

export async function login(email: string, password: string) {
  const res = await client.post<{ token: string; user: User }>("/auth/login", { email, password });
  return res.data;
}

// GET /auth/me: token interceptor'dan gelir
export async function getCurrentUser() {
  const res = await client.get<User>("/auth/me");
  return res.data;
}
