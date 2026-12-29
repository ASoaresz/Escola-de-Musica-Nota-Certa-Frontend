import { z } from "zod";

export const esquemaCadastro = z
    .object({
        nome: z
            .string()
            .trim()
            .min(3, "O nome deve possuir pelo menos 3 caracteres.")
            .max(120, "O nome deve possuir no máximo 120 caracteres."),

        email: z
            .string()
            .trim()
            .email("Informe um endereço de e-mail válido.")
            .max(250, "O e-mail deve possuir no máximo 250 caracteres."),

        senha: z
            .string()
            .min(8, "A senha deve possuir pelo menos 8 caracteres.")
            .regex(
                /^(?=.*\p{L})(?=.*\d).+$/u,
                "A senha deve conter pelo menos uma letra e um número."
            ),

        confirmarSenha: z
            .string()
            .min(1, "Confirme sua senha."),

        aceitouTermos: z
            .boolean()
            .refine(
                (valor) => valor,
                "Você precisa aceitar os termos para continuar."
            ),
    })
    .superRefine((dados, contexto) => {
        if (
            dados.confirmarSenha &&
            dados.senha !== dados.confirmarSenha
        ) {
            contexto.addIssue({
                code: "custom",
                path: ["confirmarSenha"],
                message: "As senhas não coincidem.",
            });
        }
    });

export type DadosCadastro = z.infer<typeof esquemaCadastro>;