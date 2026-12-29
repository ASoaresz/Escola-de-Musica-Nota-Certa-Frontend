"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { alterarSenha } from "@/features/auth/actions/auth.actions";
import { esquemaAlterarSenha } from "@/features/auth/schemas/alterar-senha.schema";

type CampoAlterarSenha =
    | "senhaAtual"
    | "novaSenha"
    | "confirmarSenha";

type ErrosAlterarSenha = Record<CampoAlterarSenha, string | undefined>;

const errosIniciais: ErrosAlterarSenha = {
    senhaAtual: undefined,
    novaSenha: undefined,
    confirmarSenha: undefined,
};

const classeRotulo =
    "block text-[14px] font-semibold text-[#111111] dark:text-[#F3F4F1]";

const classeCampo =
    "h-[48px] w-full rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] px-[16px] text-[14px] text-[#111111] outline-none placeholder:text-[#777777] focus-visible:border-[#0C3965] focus-visible:ring-2 focus-visible:ring-[#0C3965]/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#383838] dark:bg-[#222222] dark:text-[#F3F4F1] dark:placeholder:text-[#A3A3A3]";

const classeErroCampo =
    "mt-[6px] text-[12px] leading-[18px] text-[#D65A5A]";

export function FormularioAlterarSenha() {
    const [mostrarSenhaAtual, definirMostrarSenhaAtual] = useState(false);
    const [mostrarNovaSenha, definirMostrarNovaSenha] = useState(false);
    const [mostrarConfirmacao, definirMostrarConfirmacao] = useState(false);

    const [carregando, definirCarregando] = useState(false);

    const [erros, definirErros] =
        useState<ErrosAlterarSenha>(errosIniciais);

    function limparErro(campo: CampoAlterarSenha) {
        definirErros((atuais) => ({
            ...atuais,
            [campo]: undefined,
        }));
    }

    async function enviarFormulario(
        evento: FormEvent<HTMLFormElement>
    ) {
        evento.preventDefault();

        if (carregando) {
            return;
        }

        const formulario = evento.currentTarget;
        const dadosFormulario = new FormData(formulario);

        const dados = {
            senhaAtual: String(dadosFormulario.get("senhaAtual") ?? ""),
            novaSenha: String(dadosFormulario.get("novaSenha") ?? ""),
            confirmarSenha: String(
                dadosFormulario.get("confirmarSenha") ?? ""
            ),
        };

        const validacao = esquemaAlterarSenha.safeParse(dados);

        if (!validacao.success) {
            const novosErros = { ...errosIniciais };

            validacao.error.issues.forEach((problema) => {
                const campo = problema.path[0];

                if (
                    typeof campo === "string" &&
                    campo in novosErros &&
                    !novosErros[campo as CampoAlterarSenha]
                ) {
                    novosErros[campo as CampoAlterarSenha] =
                        problema.message;
                }
            });

            definirErros(novosErros);
            return;
        }

        definirErros(errosIniciais);
        definirCarregando(true);

        try {
            const resultado = await alterarSenha(
                validacao.data.senhaAtual,
                validacao.data.novaSenha
            );

            if (!resultado.sucesso) {
                toast.error(resultado.mensagem);
                return;
            }

            formulario.reset();
            definirErros(errosIniciais);

            definirMostrarSenhaAtual(false);
            definirMostrarNovaSenha(false);
            definirMostrarConfirmacao(false);

            toast.success(resultado.mensagem);
        } catch {
            toast.error(
                "Não foi possível alterar sua senha. Tente novamente."
            );
        } finally {
            definirCarregando(false);
        }
    }

    return (
        <form
            onSubmit={enviarFormulario}
            noValidate
            className="w-full space-y-[24px]"
        >
            <div className="space-y-[8px]">
                <label htmlFor="senhaAtual" className={classeRotulo}>
                    Senha atual
                </label>

                <div className="relative">
                    <input
                        id="senhaAtual"
                        name="senhaAtual"
                        type={mostrarSenhaAtual ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Digite sua senha atual"
                        required
                        disabled={carregando}
                        aria-invalid={Boolean(erros.senhaAtual)}
                        aria-describedby={
                            erros.senhaAtual ? "erro-senha-atual" : undefined
                        }
                        onChange={() => limparErro("senhaAtual")}
                        className={`${classeCampo} campo-senha pr-[48px]`}
                    />

                    <button
                        type="button"
                        onClick={() =>
                            definirMostrarSenhaAtual(!mostrarSenhaAtual)
                        }
                        aria-label={
                            mostrarSenhaAtual
                                ? "Ocultar senha atual"
                                : "Mostrar senha atual"
                        }
                        aria-pressed={mostrarSenhaAtual}
                        disabled={carregando}
                        className="absolute right-[10px] top-1/2 -translate-y-1/2 rounded-[4px] p-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C3965] dark:focus-visible:outline-[#D9F1EF]"
                    >
                        {mostrarSenhaAtual ? (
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

                {erros.senhaAtual && (
                    <p id="erro-senha-atual" className={classeErroCampo}>
                        {erros.senhaAtual}
                    </p>
                )}
            </div>

            <div className="space-y-[8px]">
                <label htmlFor="novaSenha" className={classeRotulo}>
                    Nova senha
                </label>

                <div className="relative">
                    <input
                        id="novaSenha"
                        name="novaSenha"
                        type={mostrarNovaSenha ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Digite sua nova senha"
                        minLength={8}
                        required
                        disabled={carregando}
                        aria-invalid={Boolean(erros.novaSenha)}
                        aria-describedby={
                            erros.novaSenha ? "erro-nova-senha" : undefined
                        }
                        onChange={() => {
                            limparErro("novaSenha");
                            limparErro("confirmarSenha");
                        }}
                        className={`${classeCampo} campo-senha pr-[48px]`}
                    />

                    <button
                        type="button"
                        onClick={() =>
                            definirMostrarNovaSenha(!mostrarNovaSenha)
                        }
                        aria-label={
                            mostrarNovaSenha
                                ? "Ocultar nova senha"
                                : "Mostrar nova senha"
                        }
                        aria-pressed={mostrarNovaSenha}
                        disabled={carregando}
                        className="absolute right-[10px] top-1/2 -translate-y-1/2 rounded-[4px] p-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C3965] dark:focus-visible:outline-[#D9F1EF]"
                    >
                        {mostrarNovaSenha ? (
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

                {erros.novaSenha && (
                    <p id="erro-nova-senha" className={classeErroCampo}>
                        {erros.novaSenha}
                    </p>
                )}
            </div>

            <div className="space-y-[8px]">
                <label htmlFor="confirmarSenha" className={classeRotulo}>
                    Confirmar nova senha
                </label>

                <div className="relative">
                    <input
                        id="confirmarSenha"
                        name="confirmarSenha"
                        type={mostrarConfirmacao ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Confirme sua nova senha"
                        required
                        disabled={carregando}
                        aria-invalid={Boolean(erros.confirmarSenha)}
                        aria-describedby={
                            erros.confirmarSenha
                                ? "erro-confirmar-senha"
                                : undefined
                        }
                        onChange={() => limparErro("confirmarSenha")}
                        className={`${classeCampo} campo-senha pr-[48px]`}
                    />

                    <button
                        type="button"
                        onClick={() =>
                            definirMostrarConfirmacao(!mostrarConfirmacao)
                        }
                        aria-label={
                            mostrarConfirmacao
                                ? "Ocultar confirmação de senha"
                                : "Mostrar confirmação de senha"
                        }
                        aria-pressed={mostrarConfirmacao}
                        disabled={carregando}
                        className="absolute right-[10px] top-1/2 -translate-y-1/2 rounded-[4px] p-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C3965] dark:focus-visible:outline-[#D9F1EF]"
                    >
                        {mostrarConfirmacao ? (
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

                {erros.confirmarSenha && (
                    <p
                        id="erro-confirmar-senha"
                        className={classeErroCampo}
                    >
                        {erros.confirmarSenha}
                    </p>
                )}
            </div>

            <Button
                type="submit"
                size="lg"
                disabled={carregando}
                aria-busy={carregando}
                className="h-[48px] w-full rounded-[6px] bg-primary text-[14px] font-medium disabled:cursor-not-allowed disabled:opacity-60"
            >
                {carregando ? "Alterando senha..." : "Alterar senha"}
            </Button>
        </form>
    );
}