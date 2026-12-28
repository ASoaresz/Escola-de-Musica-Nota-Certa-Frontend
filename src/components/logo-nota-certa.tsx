"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

type TipoLogo = "completa" | "simbolo";

type PropriedadesLogoNotaCerta = {
  tipo: TipoLogo;
  largura: number;
  altura: number;
  classePersonalizada?: string;
};

const arquivosLogo = {
  completa: {
    clara: "/images/logos/logo-completa-clara.png",
    escura: "/images/logos/logo-completa-escura.png",
    descricao: "Nota Certa - Escola de Música",
  },
  simbolo: {
    clara: "/images/logos/logo-simbolo-clara.png",
    escura: "/images/logos/logo-simbolo-escura.png",
    descricao: "Símbolo musical da Nota Certa",
  },
};

export function LogoNotaCerta({
  tipo,
  largura,
  altura,
  classePersonalizada = "",
}: PropriedadesLogoNotaCerta) {
  const { status } = useSession();
  const idioma = useLocale();
  const roteador = useRouter();
  const caminhoAtual = usePathname();

  const logo = arquivosLogo[tipo];

  function atualizarPagina() {
    if (status === "loading") return;

    if (status === "authenticated") {
      const caminhoPainel = `/${idioma}/inicio`;

      if (caminhoAtual === caminhoPainel) {
        roteador.refresh();
        return;
      }

      roteador.push(caminhoPainel);
      return;
    }

    window.location.reload();
  }

  return (
    <button
      type="button"
      onClick={atualizarPagina}
      disabled={status === "loading"}
      aria-label="Atualizar página"
      className="cursor-pointer disabled:cursor-wait"
    >
      <Image
        src={logo.clara}
        alt={logo.descricao}
        width={largura}
        height={altura}
        className={`block dark:hidden ${classePersonalizada}`}
      />

      <Image
        src={logo.escura}
        alt={logo.descricao}
        width={largura}
        height={altura}
        className={`hidden dark:block ${classePersonalizada}`}
      />
    </button>
  );
}