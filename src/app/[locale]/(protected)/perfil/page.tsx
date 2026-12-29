import { FormularioAlterarSenha } from "@/features/auth/components/formulario-alterar-senha";

export default function PaginaPerfil() {
    return (
        <main className="mx-auto flex w-full max-w-[640px] flex-col px-[24px] py-[48px]">
            <header className="mb-[32px] space-y-[8px]">
                <h1 className="text-[28px] text-[#111111] dark:text-[#F3F4F1]">
                    Alterar senha
                </h1>

                <p className="text-[14px] leading-[22px] text-[#777777] dark:text-[#A3A3A3]">
                    Atualize sua senha para manter sua conta segura.
                    Informe sua senha atual e escolha uma nova senha.
                </p>
            </header>

            <section className="rounded-[8px] border border-[#D9D9D9] bg-[#F5F5F5] p-[24px] dark:border-[#383838] dark:bg-[#222222]">
                <FormularioAlterarSenha />
            </section>
        </main>
    );
}