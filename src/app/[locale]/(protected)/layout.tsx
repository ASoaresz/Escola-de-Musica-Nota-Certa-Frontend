import type { ReactNode } from "react";

type PropriedadesLayoutProtegido = {
  children: ReactNode;
};

export default function LayoutProtegido({
  children,
}: PropriedadesLayoutProtegido) {
  return (
    <div className="imagem-de-fundo-universal flex min-h-screen w-full flex-col bg-cover bg-center bg-no-repeat">
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}