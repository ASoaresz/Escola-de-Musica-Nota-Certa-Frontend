"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "react-toastify";
import { Eye, EyeOff, UserRoundPlus } from "lucide-react";

import { EstruturaAutenticacao } from "@/components/autenticacao/estrutura-autenticacao";
import { Button } from "@/components/ui/button";

export default function PaginaLogin() {
    const idioma = useLocale();
    const roteador = useRouter();

    const motivoTratado = useRef(false);

    const [mostrarSenha, definirMostrarSenha] = useState(false);
    const [lembrarMe, definirLembrarMe] = useState(false);
    const [mensagem, definirMensagem] = useState("");
    const [tipoMensagem, definirTipoMensagem] = useState<
        "erro" | "informacao" | null
    >(null);
    const [carregando, definirCarregando] = useState(false);

    useEffect(() => {
        if (motivoTratado.current) {
            return;
        }

        motivoTratado.current = true;

        const parametros = new URLSearchParams(window.location.search);
        const motivo = parametros.get("motivo");

        if (motivo === "sessao-expirada") {
            toast.error("Sua sessão expirou. Faça login novamente.");
        }

        if (motivo === "token-invalido") {
            toast.error(
                "Sua autenticação não é mais válida. Faça login novamente."
            );
        }

        if (motivo) {
            const novaUrl = new URL(window.location.href);
            novaUrl.searchParams.delete("motivo");

            window.history.replaceState(
                window.history.state,
                "",
                novaUrl
            );
        }
    }, []);

    async function entrar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();

        if (carregando) {
            return;
        }

        definirMensagem("");
        definirTipoMensagem(null);
        definirCarregando(true);

        const formulario = new FormData(evento.currentTarget);
        const email = String(formulario.get("email") ?? "").trim();
        const senha = String(formulario.get("senha") ?? "");

        try {
            const destino = `/${idioma}/inicio`;

            const resultado = await signIn("credentials", {
                email,
                password: senha,
                redirect: false,
                redirectTo: destino,
            });

            if (resultado?.error) {
                definirTipoMensagem("erro");

                if (resultado.error === "CredentialsSignin") {
                    definirMensagem("E-mail ou senha incorretos.");
                } else {
                    definirMensagem(
                        "Não foi possível realizar o login. Tente novamente."
                    );
                }

                return;
            }

            if (!resultado?.ok) {
                definirTipoMensagem("erro");
                definirMensagem(
                    "Não foi possível realizar o login. Tente novamente."
                );

                return;
            }

            roteador.replace(destino);
            roteador.refresh();
        } catch {
            definirTipoMensagem("erro");
            definirMensagem(
                "Ocorreu um erro ao conectar. Verifique sua conexão e tente novamente."
            );
        } finally {
            definirCarregando(false);
        }
    }

    return (
        <EstruturaAutenticacao
            modo="login"
            tituloPainel="Aprender música é sempre uma boa escolha."
            descricaoPainel="Gerencie suas aulas, cursos, alunos em um só lugar."
            tituloFormulario="Acesse sua conta"
            descricaoFormulario="Entre com seu e-mail e senha para continuar."
        >
            <form onSubmit={entrar} className="mt-[40px] space-y-[28px]">
                <div className="space-y-[8px]">
                    <label
                        htmlFor="email"
                        className="block text-[14px] font-semibold text-[#111111] dark:text-[#F3F4F1]"
                    >
                        E-mail
                    </label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="seu@email.com"
                        required
                        disabled={carregando}
                        className="h-[48px] w-full rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] px-[16px] text-[14px] text-[#111111] outline-none placeholder:text-[#777777] focus-visible:border-[#0C3965] focus-visible:ring-2 focus-visible:ring-[#0C3965]/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#383838] dark:bg-[#222222] dark:text-[#F3F4F1] dark:placeholder:text-[#A3A3A3]"
                    />
                </div>

                <div className="space-y-[8px]">
                    <label
                        htmlFor="senha"
                        className="block text-[14px] font-semibold text-[#111111] dark:text-[#F3F4F1]"
                    >
                        Senha
                    </label>

                    <div className="relative">
                        <input
                            id="senha"
                            name="senha"
                            type={mostrarSenha ? "text" : "password"}
                            autoComplete="current-password"
                            placeholder="Digite sua senha"
                            required
                            disabled={carregando}
                            className="h-[48px] w-full rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] px-[16px] pr-[56px] text-[14px] text-[#111111] outline-none placeholder:text-[#777777] focus-visible:border-[#0C3965] focus-visible:ring-2 focus-visible:ring-[#0C3965]/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#383838] dark:bg-[#222222] dark:text-[#F3F4F1] dark:placeholder:text-[#A3A3A3]"
                        />

                        <button
                            type="button"
                            onClick={() => definirMostrarSenha(!mostrarSenha)}
                            aria-label={
                                mostrarSenha ? "Ocultar senha" : "Mostrar senha"
                            }
                            aria-pressed={mostrarSenha}
                            disabled={carregando}
                            className="absolute right-[12px] top-1/2 -translate-y-1/2 rounded-[4px] p-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C3965] dark:focus-visible:outline-[#D9F1EF] disabled:cursor-not-allowed"
                        >
                            {mostrarSenha ? (
                                <EyeOff
                                    size={20}
                                    strokeWidth={1.8}
                                    className="icone-interativo"
                                />
                            ) : (
                                <Eye
                                    size={20}
                                    strokeWidth={1.8}
                                    className="icone-interativo"
                                />
                            )}
                        </button>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-[12px]">
                    <label className="flex cursor-pointer items-center gap-[8px] text-[14px] text-[#111111] dark:text-[#F3F4F1]">
                        <input
                            type="checkbox"
                            checked={lembrarMe}
                            onChange={(evento) =>
                                definirLembrarMe(evento.target.checked)
                            }
                            className="size-[20px] accent-[#0C3965]"
                        />
                        Lembrar-me
                    </label>

                    <button
                        type="button"
                        onClick={() => {
                            definirTipoMensagem("informacao");
                            definirMensagem(
                                "A recuperação de senha será implementada após verificarmos o suporte da API."
                            );
                        }}
                        className="text-[14px] text-[#111111] underline underline-offset-[4px] hover:text-[#0C3965] dark:text-[#F3F4F1] dark:hover:text-[#D9F1EF]"
                    >
                        Esqueceu sua senha?
                    </button>
                </div>

                <Button
                    type="submit"
                    size="lg"
                    disabled={carregando}
                    aria-busy={carregando}
                    className="h-[48px] w-full rounded-[6px] bg-primary text-[14px] font-medium disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {carregando ? "Entrando..." : "Entrar"}
                </Button>

                {mensagem && (
                    <p
                        role={tipoMensagem === "erro" ? "alert" : "status"}
                        aria-live="polite"
                        className={`text-[14px] ${
                            tipoMensagem === "erro"
                                ? "text-[#D65A5A]"
                                : "text-[#777777] dark:text-[#A3A3A3]"
                        }`}
                    >
                        {mensagem}
                    </p>
                )}
            </form>

            <div className="my-[36px] flex items-center gap-[16px]">
                <div className="h-px flex-1 bg-[#D9D9D9] dark:bg-[#383838]" />

                <span className="text-[14px] text-[#777777] dark:text-[#A3A3A3]">
                    ou
                </span>

                <div className="h-px flex-1 bg-[#D9D9D9] dark:bg-[#383838]" />
            </div>

            <Link
                href={`/${idioma}/cadastro`}
                className="flex h-[48px] w-full items-center justify-center gap-[12px] rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] text-[14px] font-medium text-[#111111] transition-colors hover:border-[#0C3965] hover:text-[#0C3965] dark:border-[#383838] dark:bg-[#222222] dark:text-[#F3F4F1] dark:hover:border-[#D9F1EF] dark:hover:text-[#D9F1EF]"
            >
                <UserRoundPlus
                    size={20}
                    strokeWidth={1.8}
                    className="icone-interativo"
                />
                Criar uma conta
            </Link>
        </EstruturaAutenticacao>
    );
}
