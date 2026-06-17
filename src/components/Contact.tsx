"use client";

import React from 'react';

export default function Contact() {
    return (
        <section id="contato" className="w-full max-w-7xl mx-auto px-6 py-16 lg:py-24 border-t border-gray-800">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* Lado Esquerdo: Chamada e Redes Sociais */}
                <div className="flex flex-col justify-between space-y-6">
                    <div>
                        <p className="text-xs font-mono uppercase tracking-widest text-[var(--primary)] mb-2">
                            Vamos conversar?
                        </p>
                        <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
                            Leve a sua ideia para o próximo nível
                        </h2>
                        <p className="text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
                            Estou aberto a oportunidades full-time, consultorias de software e desenvolvimento de projetos ponta a ponta.
                        </p>
                    </div>

                    {/* Dados de Contato Direto */}
                    <div className="space-y-4 font-mono text-sm text-[var(--text-secondary)]">
                        <div className="flex items-center gap-3">
                            <span className="text-[var(--primary)]">✉️</span>
                            <a href="mailto:contato@dionisionery.dev" className="hover:text-[var(--text-primary)] transition-colors">
                                dionisio.santos@ufu.br
                            </a>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-[var(--primary)]">🔗</span>
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                                linkedin.com/in/dionisionery
                            </a>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-[var(--primary)]">🐙</span>
                            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                                github.com/nerycode
                            </a>
                        </div>
                    </div>
                </div>

                {/* Lado Direito: Formulário de Contato Moderno */}
                <div className="bg-[var(--surface)] border border-gray-800 rounded-2xl p-6 lg:p-8 shadow-xl">
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                                Seu Nome
                            </label>
                            <input
                                type="text"
                                placeholder="Ex: Lucas Henrique"
                                className="w-full bg-[var(--background)] border border-gray-800 rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                                Seu E-mail
                            </label>
                            <input
                                type="email"
                                placeholder="Ex: lucas@empresa.com"
                                className="w-full bg-[var(--background)] border border-gray-800 rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                                Mensagem
                            </label>
                            <textarea
                                rows={4}
                                placeholder="Descreva brevemente o seu projeto ou proposta..."
                                className="w-full bg-[var(--background)] border border-gray-800 rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder-gray-600 focus:outline-none focus:border-[var(--primary)] transition-colors resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3.5 bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white font-semibold rounded-xl shadow-lg shadow-[var(--primary)]/10 transition-all duration-200 hover:-translate-y-0.5 mt-2"
                        >
                            Enviar Mensagem
                        </button>
                    </form>
                </div>

            </div>

            {/* Linha Fina de Rodapé */}
            <div className="mt-16 lg:mt-24 pt-8 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-600">
                <p>© 2026 Dionisio Nery. Todos os direitos reservados.</p>
            </div>
        </section>
    );
}