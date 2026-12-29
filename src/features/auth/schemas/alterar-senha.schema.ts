import { z } from "zod";

export const esquemaAlterarSenha = z
  .object({
    senhaAtual: z
      .string()
      .min(1, "Informe sua senha atual."),

    novaSenha: z
      .string()
      .min(8, "A nova senha deve possuir pelo menos 8 caracteres.")
      .regex(
        /^(?=.*\p{L})(?=.*\d).+$/u,
        "A nova senha deve conter pelo menos uma letra e um número."
      ),

    confirmarSenha: z
      .string()
      .min(1, "Confirme sua nova senha."),
  })
  .superRefine((dados, contexto) => {
    if (dados.novaSenha === dados.senhaAtual) {
      contexto.addIssue({
        code: "custom",
        path: ["novaSenha"],
        message: "A nova senha deve ser diferente da senha atual.",
      });
    }

    if (dados.novaSenha !== dados.confirmarSenha) {
      contexto.addIssue({
        code: "custom",
        path: ["confirmarSenha"],
        message: "As senhas não coincidem.",
      });
    }
  });

export type DadosAlterarSenha = z.infer<typeof esquemaAlterarSenha>;