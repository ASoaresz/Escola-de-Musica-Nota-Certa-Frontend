"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Globe, ChevronDown } from "lucide-react";

import { AlternarTema } from "@/components/alternar-tema";
import { LogoNotaCerta } from "@/components/logo-nota-certa";

type ModoAutenticacao = "login" | "cadastro";
type Idioma = "pt" | "en";

type PropriedadesEstruturaAutenticacao = {
    modo: ModoAutenticacao;
    tituloPainel: string;
    descricaoPainel: string;
    tituloFormulario: string;
    descricaoFormulario: string;
    children: ReactNode;
};

export function EstruturaAutenticacao({
    modo,
    tituloPainel,
    descricaoPainel,
    tituloFormulario,
    descricaoFormulario,
    children,
}: PropriedadesEstruturaAutenticacao) {
    const cadastro = modo === "cadastro";

    const [menuIdiomaAberto, setMenuIdiomaAberto] = useState(false);
    const [idiomaSelecionado, setIdiomaSelecionado] = useState<Idioma>("pt");

    const colunas = cadastro
        ? "lg:grid-cols-[58%_42%]"
        : "lg:grid-cols-[42%_58%]";

    function selecionarIdioma(idioma: Idioma) {
        setIdiomaSelecionado(idioma);
        setMenuIdiomaAberto(false);
    }

    return (
        <motion.div
            layout
            className={`imagem-de-fundo-login relative grid min-h-screen w-full grid-cols-1 overflow-hidden bg-cover bg-center bg-no-repeat lg:grid-rows-1 ${colunas}`}
            transition={{
                layout: {
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                },
            }}
        >
            <div className="absolute right-[32px] top-[28px] z-30 flex items-center sm:right-[48px]">
                <AlternarTema />

                <div className="mx-[16px] h-[28px] w-px shrink-0 bg-[#777777]/50 dark:bg-[#A3A3A3]/50" />

                <div className="relative">
                    <button
                        type="button"
                        aria-label="Selecionar idioma"
                        aria-expanded={menuIdiomaAberto}
                        aria-haspopup="true"
                        onClick={() =>
                            setMenuIdiomaAberto((aberto) => !aberto)
                        }
                        className="group flex h-[40px] w-[72px] shrink-0 items-center justify-between text-[#111111] transition-colors dark:text-[#F3F4F1]"
                    >
                        <Globe
                            size={22}
                            strokeWidth={1.8}
                            className="icone-interativo"
                        />

                        <span className="inline-block w-[20px] text-center text-[14px] font-medium transition-colors group-hover:text-[#0C3965] dark:group-hover:text-[#D9F1EF]">
                            {idiomaSelecionado.toUpperCase()}
                        </span>

                        <ChevronDown
                            size={14}
                            strokeWidth={1.8}
                            className={`icone-interativo transition-transform duration-200 ${menuIdiomaAberto ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    {menuIdiomaAberto && (
                        <div className="absolute right-0 top-full mt-[10px] w-[180px] overflow-hidden rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] py-[6px] shadow-sm dark:border-[#383838] dark:bg-[#222222]">
                            <button
                                type="button"
                                onClick={() => selecionarIdioma("pt")}
                                aria-pressed={idiomaSelecionado === "pt"}
                                className={`flex w-full items-center justify-between px-[14px] py-[11px] text-left text-[14px] transition-colors hover:bg-[#D9D9D9]/40 dark:hover:bg-[#383838] ${idiomaSelecionado === "pt"
                                        ? "font-semibold text-[#0C3965] dark:text-[#D9F1EF]"
                                        : "text-[#111111] dark:text-[#F3F4F1]"
                                    }`}
                            >
                                <span>Português</span>

                                <span className="text-[12px] font-medium text-[#777777] dark:text-[#A3A3A3]">
                                    PT
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={() => selecionarIdioma("en")}
                                aria-pressed={idiomaSelecionado === "en"}
                                className={`flex w-full items-center justify-between px-[14px] py-[11px] text-left text-[14px] transition-colors hover:bg-[#D9D9D9]/40 dark:hover:bg-[#383838] ${idiomaSelecionado === "en"
                                        ? "font-semibold text-[#0C3965] dark:text-[#D9F1EF]"
                                        : "text-[#111111] dark:text-[#F3F4F1]"
                                    }`}
                            >
                                <span>English</span>

                                <span className="text-[12px] font-medium text-[#777777] dark:text-[#A3A3A3]">
                                    EN
                                </span>
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <motion.section
                layoutId="painel-institucional"
                transition={{
                    layout: {
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                    },
                }}
                className={`relative hidden min-h-screen flex-col justify-center overflow-hidden px-[48px] py-[56px] lg:row-start-1 lg:flex xl:px-[64px] ${cadastro ? "lg:col-start-2" : "lg:col-start-1"
                    }`}
            >
                <div
                    className={`absolute top-[104px] ${cadastro
                            ? "right-[48px] xl:right-[64px]"
                            : "left-[48px] xl:left-[64px]"
                        }`}
                >
                    <LogoNotaCerta
                        tipo="completa"
                        largura={330}
                        altura={97}
                        classePersonalizada={`h-auto w-full max-w-[330px] object-contain ${cadastro ? "object-right" : "object-left"
                            }`}
                    />
                </div>

                <div
                    className={`relative z-10 -mt-[90px] w-full max-w-[560px] ${cadastro ? "ml-auto text-right" : ""
                        }`}
                >
                    <div
                        className={`mb-[32px] h-[4px] w-[86px] bg-[#111111] dark:bg-[#F3F4F1] ${cadastro ? "ml-auto" : ""
                            }`}
                    />

                    <h1 className="font-heading text-[32px] leading-[40px] text-[#0C3965] dark:text-[#F3F4F1] sm:text-[36px] sm:leading-[44px] lg:text-[48px] lg:leading-[54px]">
                        {tituloPainel}
                    </h1>

                    <p
                        className={`mt-[20px] max-w-[400px] text-[16px] leading-[24px] text-[#777777] dark:text-[#A3A3A3] ${cadastro ? "ml-auto text-right" : ""
                            }`}
                    >
                        {descricaoPainel}
                    </p>
                </div>
            </motion.section>

            <motion.section
                layoutId="painel-formulario"
                transition={{
                    layout: {
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                    },
                }}
                className={`relative flex min-h-screen items-center justify-center bg-white px-[24px] dark:bg-[#111111] sm:px-[48px] lg:row-start-1 ${cadastro
                        ? "py-[32px] lg:col-start-1 lg:px-[32px] xl:px-[48px]"
                        : "py-[96px] lg:col-start-2 lg:px-[64px] xl:px-[96px]"
                    }`}
            >
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.4,
                        delay: 0.12,
                        ease: "easeOut",
                    }}
                    className={`w-full ${cadastro ? "max-w-[820px]" : "max-w-[590px]"
                        }`}
                >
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
                        {tituloFormulario}
                    </h2>

                    <p className="mt-[12px] text-[18px] leading-[27px] text-[#777777] dark:text-[#A3A3A3]">
                        {descricaoFormulario}
                    </p>

                    {children}
                </motion.div>
            </motion.section>
        </motion.div>
    );
}