
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { Eye, EyeOff, UserRoundPlus } from "lucide-react";

import { AlternarTema } from "@/components/alternar-tema";
import { LogoNotaCerta } from "@/components/logo-nota-certa";
import { Button } from "@/components/ui/button";

export default function PaginaLogin() {
    const idioma = useLocale();

    const [mostrarSenha, definirMostrarSenha] = useState(false);
    const [lembrarMe, definirLembrarMe] = useState(false);
    const [mensagem, definirMensagem] = useState("");

    function entrar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();

        definirMensagem(
            "A autenticação será conectada ao NextAuth na próxima etapa."
        );
    }

    return (
        <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[42%_58%]">

            <section className="relative hidden flex-col justify-center px-[48px] py-[56px] lg:flex xl:px-[64px]">

                <div className="absolute left-[48px] top-[104px] xl:left-[64px]">
                    <LogoNotaCerta
                        tipo="completa"
                        largura={330}
                        altura={97}
                        classePersonalizada="h-auto w-full max-w-[330px] object-contain object-left"
                    />
                </div>

                <div className="-mt-[90px] max-w-[560px]">
                    <div className="mb-[32px] h-[4px] w-[86px] bg-[#111111] dark:bg-[#F3F4F1]" />

                    <h1 className="font-heading text-[32px] leading-[40px] text-[#0C3965] dark:text-[#F3F4F1] sm:text-[36px] sm:leading-[44px] lg:text-[48px] lg:leading-[54px]">
                        Aprender música é sempre uma boa escolha.
                    </h1>

                    <p className="mt-[20px] max-w-[400px] text-[16px] leading-[24px] text-[#777777] dark:text-[#A3A3A3]">
                        Gerencie suas aulas, cursos, alunos em um só lugar.
                    </p>
                </div>
            </section>

            <section className="relative flex min-h-screen items-center justify-center bg-white px-[24px] py-[96px] dark:bg-[#111111] sm:px-[48px] lg:px-[64px] xl:px-[96px]">

                <div className="absolute right-[32px] top-[28px] sm:right-[48px]">
                    <AlternarTema />
                </div>

                <div className="w-full max-w-[590px]">

                    <div className="mb-[40px] lg:hidden">
                        <LogoNotaCerta
                            tipo="completa"
                            largura={260}
                            altura={100}
                            classePersonalizada="h-auto w-full max-w-[260px] object-contain object-left"
                        />
                    </div>

                    <div className="mb-[32px] h-[4px] w-[86px] bg-[#111111] dark:bg-[#F3F4F1]" />

                    <h2 className="font-heading text-[36px] leading-[43px] text-[#111111] dark:text-[#F3F4F1]">
                        Acesse sua conta
                    </h2>

                    <p className="mt-[12px] text-[18px] leading-[27px] text-[#777777] dark:text-[#A3A3A3]">
                        Entre com seu e-mail e senha para continuar.
                    </p>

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
                                className="h-[48px] w-full rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] px-[16px] text-[14px] text-[#111111] outline-none placeholder:text-[#777777] focus-visible:border-[#0C3965] focus-visible:ring-2 focus-visible:ring-[#0C3965]/20 dark:border-[#383838] dark:bg-[#222222] dark:text-[#F3F4F1] dark:placeholder:text-[#A3A3A3]"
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
                                    className="h-[48px] w-full rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] px-[16px] pr-[56px] text-[14px] text-[#111111] outline-none placeholder:text-[#777777] focus-visible:border-[#0C3965] focus-visible:ring-2 focus-visible:ring-[#0C3965]/20 dark:border-[#383838] dark:bg-[#222222] dark:text-[#F3F4F1] dark:placeholder:text-[#A3A3A3]"
                                />

                                <button
                                    type="button"
                                    onClick={() => definirMostrarSenha(!mostrarSenha)}
                                    aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                                    className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#111111] transition-colors hover:text-[#0C3965] dark:text-[#F3F4F1] dark:hover:text-[#A3A3A3]"
                                >
                                    {mostrarSenha ? (
                                        <EyeOff size={20} strokeWidth={1.8} />
                                    ) : (
                                        <Eye size={20} strokeWidth={1.8} />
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
                                onClick={() =>
                                    definirMensagem(
                                        "A recuperação de senha será implementada após verificarmos o suporte da API."
                                    )
                                }
                                className="text-[14px] text-[#111111] underline underline-offset-[4px] hover:text-[#0C3965] dark:text-[#F3F4F1]"
                            >
                                Esqueceu sua senha?
                            </button>

                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="h-[48px] w-full rounded-[6px] bg-primary text-[14px] font-medium"
                        >
                            Entrar
                        </Button>

                        {mensagem && (
                            <p
                                role="status"
                                className="text-[14px] text-[#777777] dark:text-[#A3A3A3]"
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
                        className="flex h-[48px] w-full items-center justify-center gap-[12px] rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] text-[14px] font-medium text-[#111111] transition-colors hover:border-[#0C3965] hover:text-[#0C3965] dark:border-[#383838] dark:bg-[#222222] dark:text-[#F3F4F1] dark:hover:border-[#F3F4F1]"
                    >
                        <UserRoundPlus size={20} strokeWidth={1.8} />
                        Criar uma conta
                    </Link>

                </div>
            </section>

        </div>
    );
}
