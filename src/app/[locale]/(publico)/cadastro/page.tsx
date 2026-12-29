"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";

import { EstruturaAutenticacao } from "@/components/autenticacao/estrutura-autenticacao";
import { Button } from "@/components/ui/button";
import { esquemaCadastro } from "@/features/auth/schemas/cadastro.schema";
import type { RegistroApiResponse } from "@/features/auth/types/auth.types";
import { ApiError, apiFetch } from "@/lib/api";

type CampoCadastro =
    | "nome"
    | "email"
    | "senha"
    | "confirmarSenha"
    | "aceitouTermos";

type ErrosCadastro = Record<CampoCadastro, string | undefined>;

const errosIniciais: ErrosCadastro = {
    nome: undefined,
    email: undefined,
    senha: undefined,
    confirmarSenha: undefined,
    aceitouTermos: undefined,
};

const classeRotulo =
    "block text-[14px] font-semibold text-[#111111] dark:text-[#F3F4F1]";

const classeCampo =
    "h-[48px] w-full rounded-[6px] border border-[#D9D9D9] bg-[#F5F5F5] px-[16px] text-[14px] text-[#111111] outline-none placeholder:text-[#777777] focus-visible:border-[#0C3965] focus-visible:ring-2 focus-visible:ring-[#0C3965]/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#383838] dark:bg-[#222222] dark:text-[#F3F4F1] dark:placeholder:text-[#A3A3A3]";

const classeErroCampo =
    "mt-[6px] text-[12px] leading-[18px] text-[#D65A5A]";

export default function PaginaCadastro() {
    const idioma = useLocale();
    const roteador = useRouter();

    const [mostrarSenha, definirMostrarSenha] = useState(false);
    const [mostrarConfirmacao, definirMostrarConfirmacao] = useState(false);
    const [aceitouTermos, definirAceitouTermos] = useState(false);
    const [carregando, definirCarregando] = useState(false);
    const [cadastroConcluido, definirCadastroConcluido] = useState(false);
    const [mensagem, definirMensagem] = useState("");
    const [tipoMensagem, definirTipoMensagem] = useState<
        "erro" | "sucesso" | null
    >(null);
    const [erros, definirErros] =
        useState<ErrosCadastro>(errosIniciais);

    function limparErro(campo: CampoCadastro) {
        definirErros((atuais) => ({
            ...atuais,
            [campo]: undefined,
        }));
    }

    async function cadastrar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();

        if (carregando || cadastroConcluido) {
            return;
        }

        definirMensagem("");
        definirTipoMensagem(null);

        const formulario = new FormData(evento.currentTarget);

        const dados = {
            nome: String(formulario.get("nome") ?? ""),
            email: String(formulario.get("email") ?? ""),
            senha: String(formulario.get("senha") ?? ""),
            confirmarSenha: String(
                formulario.get("confirmarSenha") ?? ""
            ),
            aceitouTermos:
                formulario.get("aceitouTermos") === "on",
        };

        const validacao = esquemaCadastro.safeParse(dados);

        if (!validacao.success) {
            const novosErros = { ...errosIniciais };

            validacao.error.issues.forEach((problema) => {
                const campo = problema.path[0];

                if (
                    typeof campo === "string" &&
                    campo in novosErros &&
                    !novosErros[campo as CampoCadastro]
                ) {
                    novosErros[campo as CampoCadastro] =
                        problema.message;
                }
            });

            definirErros(novosErros);
            return;
        }

        definirErros(errosIniciais);
        definirCarregando(true);

        try {
            const resposta = await apiFetch<RegistroApiResponse>(
                "/auth/registro",
                {
                    method: "POST",
                    body: JSON.stringify({
                        nome: validacao.data.nome,
                        email: validacao.data.email,
                        senha: validacao.data.senha,
                    }),
                }
            );

            definirCadastroConcluido(true);

            toast.success(
                `Cadastro realizado com sucesso, ${resposta.nome}! Agora você pode acessar sua conta.`
            );

            roteador.replace(`/${idioma}/login`);
        } catch (erro) {
            if (erro instanceof ApiError) {
                if (erro.status === 409) {
                    definirMensagem(
                        "Este e-mail já está cadastrado. Utilize outro endereço."
                    );
                } else if (erro.status === 400) {
                    definirMensagem(erro.message);
                } else {
                    definirMensagem(
                        "Não foi possível concluir o cadastro. Tente novamente."
                    );
                }
            } else {
                definirMensagem(
                    "Erro de conexão. Verifique sua conexão e tente novamente."
                );
            }

            definirTipoMensagem("erro");
        } finally {
            definirCarregando(false);
        }
    }

    return (
        <EstruturaAutenticacao
            modo="cadastro"
            tituloPainel="Faça parte da nossa escola!"
            descricaoPainel="Aprenda, evolua e compartilhe a música com a gente."
            tituloFormulario="Cadastro de Usuário"
            descricaoFormulario="Preencha os dados abaixo para criar sua conta."
        >
            <form
                onSubmit={cadastrar}
                noValidate
                className="mt-[32px] space-y-[24px]"
            >
                <div className="space-y-[8px]">
                    <label htmlFor="nome" className={classeRotulo}>
                        Nome completo
                    </label>

                    <input
                        id="nome"
                        name="nome"
                        type="text"
                        autoComplete="name"
                        placeholder="Digite seu nome completo"
                        maxLength={120}
                        required
                        disabled={carregando || cadastroConcluido}
                        aria-invalid={Boolean(erros.nome)}
                        aria-describedby={
                            erros.nome ? "erro-nome" : undefined
                        }
                        onChange={() => limparErro("nome")}
                        className={classeCampo}
                    />

                    {erros.nome && (
                        <p id="erro-nome" className={classeErroCampo}>
                            {erros.nome}
                        </p>
                    )}
                </div>

                <div className="space-y-[8px]">
                    <label htmlFor="email" className={classeRotulo}>
                        E-mail
                    </label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="seu@email.com"
                        maxLength={250}
                        required
                        disabled={carregando || cadastroConcluido}
                        aria-invalid={Boolean(erros.email)}
                        aria-describedby={
                            erros.email ? "erro-email" : undefined
                        }
                        onChange={() => limparErro("email")}
                        className={classeCampo}
                    />

                    {erros.email && (
                        <p id="erro-email" className={classeErroCampo}>
                            {erros.email}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2">
                    <div className="space-y-[8px]">
                        <label htmlFor="senha" className={classeRotulo}>
                            Senha
                        </label>

                        <div className="relative">
                            <input
                                id="senha"
                                name="senha"
                                type={mostrarSenha ? "text" : "password"}
                                autoComplete="new-password"
                                placeholder="Digite sua senha"
                                minLength={8}
                                required
                                disabled={carregando || cadastroConcluido}
                                aria-invalid={Boolean(erros.senha)}
                                aria-describedby={
                                    erros.senha ? "erro-senha" : undefined
                                }
                                onChange={() => {
                                    limparErro("senha");
                                    limparErro("confirmarSenha");
                                }}
                                className={`${classeCampo} campo-senha pr-[48px]`}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    definirMostrarSenha(!mostrarSenha)
                                }
                                aria-label={
                                    mostrarSenha
                                        ? "Ocultar senha"
                                        : "Mostrar senha"
                                }
                                aria-pressed={mostrarSenha}
                                disabled={carregando || cadastroConcluido}
                                className="absolute right-[10px] top-1/2 -translate-y-1/2 rounded-[4px] p-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C3965] dark:focus-visible:outline-[#D9F1EF]"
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

                        {erros.senha && (
                            <p id="erro-senha" className={classeErroCampo}>
                                {erros.senha}
                            </p>
                        )}
                    </div>

                    <div className="space-y-[8px]">
                        <label
                            htmlFor="confirmarSenha"
                            className={classeRotulo}
                        >
                            Confirmar senha
                        </label>

                        <div className="relative">
                            <input
                                id="confirmarSenha"
                                name="confirmarSenha"
                                type={
                                    mostrarConfirmacao ? "text" : "password"
                                }
                                autoComplete="new-password"
                                placeholder="Confirme sua senha"
                                required
                                disabled={carregando || cadastroConcluido}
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
                                    definirMostrarConfirmacao(
                                        !mostrarConfirmacao
                                    )
                                }
                                aria-label={
                                    mostrarConfirmacao
                                        ? "Ocultar confirmação de senha"
                                        : "Mostrar confirmação de senha"
                                }
                                aria-pressed={mostrarConfirmacao}
                                disabled={carregando || cadastroConcluido}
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
                </div>

                <div className="space-y-[8px]">
                    <label className="flex cursor-pointer items-center gap-[10px] text-[13px] leading-[21px] text-[#111111] dark:text-[#F3F4F1]">
                        <input
                            type="checkbox"
                            name="aceitouTermos"
                            checked={aceitouTermos}
                            onChange={(evento) => {
                                definirAceitouTermos(
                                    evento.target.checked
                                );
                                limparErro("aceitouTermos");
                            }}
                            disabled={carregando || cadastroConcluido}
                            className="size-[20px] shrink-0 accent-[#0C3965]"
                        />

                        <span>
                            Li e aceito os{" "}
                            <span className="underline underline-offset-[3px]">
                                Termos de Uso
                            </span>{" "}
                            e a{" "}
                            <span className="underline underline-offset-[3px]">
                                Política de Privacidade
                            </span>.
                        </span>
                    </label>

                    {erros.aceitouTermos && (
                        <p className={classeErroCampo}>
                            {erros.aceitouTermos}
                        </p>
                    )}
                </div>

                <div className="space-y-[8px]">
                    <Button
                        type="submit"
                        size="lg"
                        disabled={carregando || cadastroConcluido}
                        aria-busy={carregando}
                        className="h-[48px] w-full rounded-[6px] bg-primary text-[14px] font-medium disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {carregando
                            ? "Cadastrando..."
                            : cadastroConcluido
                                ? "Cadastro concluído"
                                : "Cadastrar"}
                    </Button>

                    {mensagem && (
                        <p
                            role={
                                tipoMensagem === "erro"
                                    ? "alert"
                                    : "status"
                            }
                            aria-live="polite"
                            className={`text-[13px] leading-[18px] ${
                                tipoMensagem === "sucesso"
                                    ? "text-[#386B50] dark:text-[#D9F1EF]"
                                    : "text-[#D65A5A]"
                            }`}
                        >
                            {mensagem}
                        </p>
                    )}
                </div>
            </form>

            <div className="my-[28px] flex items-center gap-[16px]">
                <div className="h-px flex-1 bg-[#D9D9D9] dark:bg-[#383838]" />

                <span className="text-[14px] text-[#777777] dark:text-[#A3A3A3]">
                    ou
                </span>

                <div className="h-px flex-1 bg-[#D9D9D9] dark:bg-[#383838]" />
            </div>

            <Link
                href={`/${idioma}/login`}
                className="flex h-[48px] w-full items-center justify-center rounded-[6px] border border-[#D9D9D9] bg-transparent text-[14px] font-medium text-[#111111] transition-colors hover:border-[#0C3965] hover:text-[#0C3965] dark:border-[#383838] dark:text-[#F3F4F1] dark:hover:border-[#D9F1EF] dark:hover:text-[#D9F1EF]"
            >
                Voltar para o login
            </Link>
        </EstruturaAutenticacao>
    );
}