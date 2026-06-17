import Image from "next/image";
import React from 'react';

export default function HeroVisual() {
    return (
        // Adicionado px-4 nas laterais para criar uma margem de segurança para as bordas dos balões
        <div className="relative w-full h-[550px] flex items-center justify-center px-4">

            {/* Card Central da Foto (Z-index na frente e totalmente estático) */}
            <div className="relative w-72 h-96 bg-[var(--surface)] border border-gray-800 rounded-2xl overflow-hidden shadow-2xl z-30 transition-transform duration-500 hover:scale-[1.02]">
                <div className="relative w-full h-full bg-gradient-to-b from-gray-800/50 to-gray-900/90 flex items-center justify-center border-b-4 border-[var(--primary)]">
                    <Image
                        src="/dionisio.jpg"
                        alt="Foto de Dionisio Nery"
                        fill
                        className="object-cover object-top"
                        priority
                    />
                </div>
            </div>

            {/* ========================================================
                BALÕES ORBITANDO AO REDOR (POSICIONAMENTO CORRIGIDO)
               ======================================================== */}

            {/* BALÃO 1: Superior Esquerdo */}
            <div className="absolute top-4 left-0 lg:-left-12 bg-[var(--background)]/90 backdrop-blur-md border border-gray-800 p-4 rounded-xl shadow-2xl z-10 max-w-[200px] animate-float-4s">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-blue-400 text-base">💻</span>
                    <h4 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider font-mono">Frontend SPAs</h4>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] leading-normal">
                    Interfaces dinâmicas e reativas construídas com React, Angular e Next.js.
                </p>
            </div>

            {/* BALÃO 2: Centro Direito (Corrigido de lg:-right-8 para lg:-right-4 para resgatar a borda) */}
            <div className="absolute top-1/4 -right-4 lg:-right-4 bg-[var(--background)]/90 backdrop-blur-md border border-gray-800 p-4 rounded-xl shadow-2xl z-10 max-w-[200px] animate-float-5s">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-emerald-400 text-base">⚙️</span>
                    <h4 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider font-mono">Robust Backend</h4>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] leading-normal">
                    Arquiteturas seguras e APIs RESTful de alta performance utilizando PHP e Laravel.
                </p>
            </div>

            {/* BALÃO 3: Inferior Esquerdo */}
            <div className="absolute bottom-6 left-0 lg:-left-4 bg-[var(--background)]/90 backdrop-blur-md border border-gray-800 p-4 rounded-xl shadow-2xl z-10 max-w-[210px] animate-float-6s">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-cyan-400 text-base">🗄️</span>
                    <h4 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider font-mono">Data & Query</h4>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] leading-normal">
                    Modelagem relacional inteligente e queries otimizadas com MySQL.
                </p>
            </div>

        </div>
    );
}
