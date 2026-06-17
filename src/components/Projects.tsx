import React from 'react';

// Definição da estrutura de dados do projeto para o TypeScript
interface Project {
    title: string;
    description: string;
    techStack: string[];
    type: 'FullStack' | 'Frontend' | 'Backend';
    repoLink?: string;
}

export default function Projects() {
    // Array com exemplos práticos alinhados com a sua stack real
    const projectList: Project[] = [
        {
            title: "Plataforma de Gestão ERP",
            description: "Desenvolvimento de um sistema integrado para controle de chamados e incidentes, focado em alta performance, arquitetura MVC e relatórios em tempo real.",
            techStack: ["Laravel", "PHP", "MySQL", "React"],
            type: "FullStack",
        },
        {
            title: "Dashboard Operacional Reativo",
            description: "Interface administrativa moderna e fluida para monitoramento de logs de sistemas operacionais e métricas, consumindo APIs RESTful de forma assíncrona.",
            techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
            type: "Frontend",
        },
        {
            title: "API RESTful corporativa",
            description: "Construção de uma infraestrutura robusta de backend com autenticação JWT, tratamento de filas de processos e otimização de queries relacionais complexas.",
            techStack: ["PHP", "Laravel", "MySQL"],
            type: "Backend",
        }
    ];

    return (
        <section id="projetos" className="w-full max-w-7xl mx-auto px-6 py-16 lg:py-24 border-t border-gray-800">

            {/* Cabeçalho da Seção - Inspirado no layout de texto do seu print */}
            <div className="mb-12">
                <p className="text-xs font-mono uppercase tracking-widest text-[var(--primary)] mb-2">
                    Aplicações & Sistemas
                </p>
                <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                    Soluções desenvolvidas de ponta a ponta
                </h2>
            </div>

            {/* Grid de Cards Responsivo */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projectList.map((project, index) => (
                    <div
                        key={index}
                        className="group relative bg-[var(--surface)] border border-gray-800 rounded-xl p-6 transition-all duration-300 hover:border-gray-700 hover:-translate-y-1 flex flex-col justify-between h-full shadow-md"
                    >
                        <div>
                            {/* Badge dinâmico baseado na categoria do projeto */}
                            <span className={`inline-block text-[10px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded mb-4 ${
                                project.type === 'FullStack' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                    project.type === 'Backend' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                        'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            }`}>
                {project.type}
              </span>

                            {/* Título do Projeto */}
                            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--primary)] transition-colors">
                                {project.title}
                            </h3>

                            {/* Descrição Técnica */}
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                                {project.description}
                            </p>
                        </div>

                        {/* Rodapé do Card: Tags de Tecnologias e Link */}
                        <div>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-[11px] font-mono text-gray-400 bg-[var(--background)] px-2 py-0.5 rounded border border-gray-800"
                                    >
                    {tech}
                  </span>
                                ))}
                            </div>

                            <a
                                href={project.repoLink || "#"}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors pt-2"
                            >
                                Ver repositório
                                <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-200">→</span>
                            </a>
                        </div>

                    </div>
                ))}
            </div>

        </section>
    );
}