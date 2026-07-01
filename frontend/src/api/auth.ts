import apiClient from "./client";
import type { AuthUser, LoginResponse } from "../types";

/**
 * POST /auth/login
 * The confirmed schema is `Body_login_auth_login_post`, which FastAPI's
 * OAuth2PasswordRequestForm generates as `application/x-www-form-urlencoded`
 * (fields: username, password). We keep this exact content-type/shape so we
 * never deviate from the real backend contract.
 */
export async function login(email: string, password: string): Promise<LoginResponse> {
  const form = new URLSearchParams();
  form.append("username", email);
  form.append("password", password);

  const { data } = await apiClient.post<LoginResponse>("/auth/login", form, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  return data;
}

/** GET /auth/me */
export async function getMe(): Promise<AuthUser> {
  const { data } = await apiClient.get<AuthUser>("/auth/me");
  return data;
}
