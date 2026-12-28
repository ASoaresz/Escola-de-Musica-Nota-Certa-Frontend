import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { ApiError, apiFetch } from "@/lib/api";
import type { LoginApiResponse } from "@/features/auth/types/auth.types";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 2 * 60 * 60,
  },
  providers: [
    Credentials({
      name: "Credenciais",
      credentials: {
        email: {
          label: "E-mail",
          type: "email",
        },
        password: {
          label: "Senha",
          type: "password",
        },
      },
      async authorize(credentials) {
        const email = credentials.email;
        const password = credentials.password;

        if (
          typeof email !== "string" ||
          typeof password !== "string" ||
          !email.trim() ||
          !password
        ) {
          return null;
        }

        try {
          const response = await apiFetch<LoginApiResponse>("/auth/login", {
            method: "POST",
            body: JSON.stringify({
              email: email.trim(),
              senha: password,
            }),
          });

          if (!response.accessToken || !response.email || !response.nome) {
            return null;
          }

          return {
            id: String(response.id),
            name: response.nome,
            email: response.email,
            accessToken: response.accessToken,
            tokenType: response.tokenType,
            accessTokenExpiresAt: response.expiresAt,
          };
        } catch (error) {
          if (error instanceof ApiError && error.status === 401) {
            return null;
          }

          throw error;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        token.accessToken = user.accessToken;
        token.tokenType = user.tokenType;
        token.accessTokenExpiresAt = user.accessTokenExpiresAt;
      }

      return token;
    },
    async session({ session, token }) {
      session.user.id = token.userId ?? "";
      session.accessToken = token.accessToken;
      session.tokenType = token.tokenType;
      session.accessTokenExpiresAt = token.accessTokenExpiresAt;

      return session;
    },
  },
});