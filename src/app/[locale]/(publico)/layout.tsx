import type { ReactNode } from "react";

import { TransicaoAutenticacao } from "@/components/autenticacao/transicao-autenticacao";

type PropriedadesLayoutPublico = {
    children: ReactNode;
};

export default function LayoutPublico({
    children,
}: PropriedadesLayoutPublico) {
    return (
        <main className="relative min-h-screen w-full">
            <TransicaoAutenticacao>
                {children}
            </TransicaoAutenticacao>
        </main>
    );
}
