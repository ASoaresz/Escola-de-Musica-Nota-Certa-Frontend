import type { ReactNode } from "react";

type PropriedadesLayoutPublico = {
  children: ReactNode;
};

export default function LayoutPublico({
  children,
}: PropriedadesLayoutPublico) {
  return (
    <main className="imagem-de-fundo-login min-h-screen w-full bg-cover bg-center bg-no-repeat">
      {children}
    </main>
  );
}