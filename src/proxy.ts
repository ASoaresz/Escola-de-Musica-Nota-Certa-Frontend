import { auth } from "./auth";
import { routing } from "./i18n/routing";
import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";

const tratarInternacionalizacao = createMiddleware(routing);

const rotasPublicas = ["/login", "/cadastro"];

export default auth((requisicao) => {
  const respostaInternacional = tratarInternacionalizacao(requisicao);

  if (!respostaInternacional.ok) {
    return respostaInternacional;
  }

  const caminho = requisicao.nextUrl.pathname;

  const idioma =
    routing.locales.find(
      (item) =>
        caminho === `/${item}` || caminho.startsWith(`/${item}/`)
    ) ?? routing.defaultLocale;

  const caminhoSemIdioma =
    caminho.replace(
      new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`),
      ""
    ) || "/";

  const erroAutenticacao = requisicao.auth?.error;

  if (erroAutenticacao) {
    const motivo =
      erroAutenticacao === "AccessTokenExpired"
        ? "sessao-expirada"
        : "token-invalido";

    const resposta = NextResponse.redirect(
      new URL(`/${idioma}/login?motivo=${motivo}`, requisicao.url)
    );

    requisicao.cookies
      .getAll()
      .filter((cookie) => cookie.name.includes("authjs.session-token"))
      .forEach((cookie) => {
        resposta.cookies.delete(cookie.name);
      });

    return resposta;
  }

  const rotaPublica = rotasPublicas.includes(caminhoSemIdioma);
  const usuarioAutenticado = Boolean(requisicao.auth?.user);

  if (!usuarioAutenticado && !rotaPublica) {
    return NextResponse.redirect(
      new URL(`/${idioma}/login`, requisicao.url)
    );
  }

  if (usuarioAutenticado && rotaPublica) {
    return NextResponse.redirect(
      new URL(`/${idioma}/inicio`, requisicao.url)
    );
  }

  return respostaInternacional;
});

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};