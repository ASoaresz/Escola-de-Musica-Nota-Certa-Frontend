import "next-auth/jwt";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    accessToken: string;
    tokenType: string;
  }

  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
    error?: "AccessTokenExpired" | "AccessTokenInvalid";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string;
    accessToken?: string;
    tokenType?: string;
    apiTokenExpiresAt?: number;
    error?: "AccessTokenExpired" | "AccessTokenInvalid";
  }
}