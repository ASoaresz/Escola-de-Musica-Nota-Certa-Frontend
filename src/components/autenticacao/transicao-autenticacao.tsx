"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
    AnimatePresence,
    LayoutGroup,
    MotionConfig,
    motion,
} from "motion/react";

type PropriedadesTransicaoAutenticacao = {
    children: ReactNode;
};

export function TransicaoAutenticacao({
    children,
}: PropriedadesTransicaoAutenticacao) {
    const caminho = usePathname();

    return (
        <MotionConfig reducedMotion="user">
            <LayoutGroup id="nota-certa-autenticacao">
                <div className="relative min-h-screen w-full">
                    <AnimatePresence initial={false} mode="sync">
                        <motion.div
                            key={caminho}
                            className="absolute inset-0 min-h-screen w-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: 0.25,
                                ease: "easeInOut",
                            }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </LayoutGroup>
        </MotionConfig>
    );
}