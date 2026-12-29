import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { ApiError, apiFetch } from "@/lib/api";
import type { LoginApiResponse } from "@/features/auth/types/auth.types";

type ErroAutenticacao = "AccessTokenExpired" | "AccessTokenInvalid";

function obterExpiracaoToken(token: string): number | null {
  try {
    const partes = token.split(".");

    if (partes.length !== 3) {
      return null;
    }

    const conteudo = JSON.parse(
      Buffer.from(partes[1], "base64url").toString("utf8")
    );

    if (typeof conteudo.exp !== "number") {
      return null;
    }

    return conteudo.exp * 1000;
  } catch {
    return null;
  }
}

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

        const expiracao = obterExpiracaoToken(user.accessToken);

        if (expiracao === null) {
          token.error = "AccessTokenInvalid" satisfies ErroAutenticacao;
          token.apiTokenExpiresAt = undefined;
        } else {
          token.apiTokenExpiresAt = expiracao;
          token.error =
            expiracao <= Date.now() ? "AccessTokenExpired" : undefined;
        }
      }

      if (
        token.apiTokenExpiresAt !== undefined &&
        Date.now() >= token.apiTokenExpiresAt
      ) {
        token.error = "AccessTokenExpired";
      }

      return token;
    },
    async session({ session, token }) {
      session.user.id = token.userId ?? "";
      session.error = token.error;

      return session;
    },
  },
});