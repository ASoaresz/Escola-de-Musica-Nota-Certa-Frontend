
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function AlternarTema() {
  const { resolvedTheme, setTheme } = useTheme();

  function alternarTema() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="text-icon"
      onClick={alternarTema}
      aria-label="Alternar entre modo claro e escuro"
      title="Alternar entre modo claro e escuro"
    >
      <Moon
        className="block dark:hidden"
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
      />

      <Sun
        className="hidden dark:block"
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </Button>
  );
}