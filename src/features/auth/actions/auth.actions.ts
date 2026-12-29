
"use server";

import { signOut } from "@/auth";
import { getToken } from "next-auth/jwt";
import { headers } from "next/headers";

import { ApiError, apiFetch } from "@/lib/api";

type RespostaAlteracaoSenha = {
  message: string;
};

type ResultadoAcao = {
  sucesso: boolean;
  mensagem: string;
};

const idiomasDisponiveis = ["pt-BR", "en"] as const;

type IdiomaDisponivel = (typeof idiomasDisponiveis)[number];

async function obterTokenApi(): Promise<string | null> {
  const cabecalhos = new Headers(await headers());

  const tokenSessao = await getToken({
    req: { headers: cabecalhos },
    secret: process.env.AUTH_SECRET,
    secureCookie: process.env.NODE_ENV === "production",
  });

  if (
    !tokenSessao ||
    typeof tokenSessao.accessToken !== "string" ||
    !tokenSessao.accessToken ||
    typeof tokenSessao.apiTokenExpiresAt !== "number"
  ) {
    return null;
  }

  if (Date.now() >= tokenSessao.apiTokenExpiresAt) {
    return null;
  }

  return tokenSessao.accessToken;
}

export async function alterarSenha(
  senhaAtual: string,
  novaSenha: string
): Promise<ResultadoAcao> {
  try {
    const token = await obterTokenApi();

    if (!token) {
      return {
        sucesso: false,
        mensagem: "Sua sessão expirou. Faça login novamente.",
      };
    }

    await apiFetch<RespostaAlteracaoSenha>("/auth/senha", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        senhaAtual,
        novaSenha,
      }),
    });

    return {
      sucesso: true,
      mensagem: "Senha alterada com sucesso.",
    };
  } catch (erro) {
    if (erro instanceof ApiError) {
      if (erro.status === 401) {
        return {
          sucesso: false,
          mensagem: "Sua sessão expirou. Faça login novamente.",
        };
      }

      if (erro.status === 403) {
        return {
          sucesso: false,
          mensagem: "Você não tem permissão para realizar esta operação.",
        };
      }

      return {
        sucesso: false,
        mensagem: erro.message,
      };
    }

    return {
      sucesso: false,
      mensagem: "Não foi possível alterar sua senha. Tente novamente.",
    };
  }
}

export async function encerrarSessao(idioma: string): Promise<void> {
  const idiomaValido: IdiomaDisponivel = idiomasDisponiveis.includes(
    idioma as IdiomaDisponivel
  )
    ? (idioma as IdiomaDisponivel)
    : "pt-BR";

  await signOut({
    redirectTo: `/${idiomaValido}/login`,
  });
}
