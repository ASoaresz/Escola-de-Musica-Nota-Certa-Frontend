import { redirect } from "next/navigation";

type PropriedadesPaginaInicial = {
  params: Promise<{ locale: string }>;
};

export default async function PaginaInicial({
  params,
}: PropriedadesPaginaInicial) {
  const { locale } = await params;

  redirect(`/${locale}/inicio`);
}
