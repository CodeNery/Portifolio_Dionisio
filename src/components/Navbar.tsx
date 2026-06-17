import React from 'react';

export default function Navbar() {
    return (
        <nav className="w-full max-w-7xl mx-auto px-6 py-5 flex justify-between items-center border-b border-gray-800 bg-[#0B0F19]">
            <div className="text-xl font-bold tracking-wider font-mono text-white">
                DN<span className="text-blue-500">.dev</span>
            </div>

            <div className="flex gap-8 text-sm font-medium text-gray-400">
                <a href="#sobre" className="hover:text-blue-500 transition-colors">Sobre</a>
                <a href="#projetos" className="hover:text-blue-500 transition-colors">Projetos</a>
                <a href="#contato" className="hover:text-blue-500 transition-colors">Contato</a>
            </div>

            <a
                href="#contato"
                className="px-4 py-2 text-blue-500 rounded-lg text-sm font-semibold hover:bg-blue-500/10 transition-all duration-300"
            >
            </a>
        </nav>
    );
}