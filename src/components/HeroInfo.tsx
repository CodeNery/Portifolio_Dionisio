import React from 'react';

export default function HeroInfo() {
    const skills = ["JS/TS", "PHP", "React", "Laravel", "MySQL", "Angular", "Next.js"];

    return (
        <div className="flex flex-col justify-center space-y-6 text-left bg-[#0B0F19]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs w-fit font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Disponível para novos projetos FullStack
            </div>

            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-white">
                Dionisio Nery <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
          Programador Web FullStack
        </span>
            </h1>

            <p className="text-base lg:text-lg text-gray-400 max-w-lg leading-relaxed">
                Especialista no desenvolvimento de aplicações ponta a ponta, unindo interfaces
                modernas e reativas a ecossistemas de backend sólidos, performáticos e seguros.
            </p>

            <div className="pt-2">
                <p className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">Core Tech Stack:</p>
                <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                        <span
                            key={skill}
                            className="px-3 py-1.5 bg-[#1E2640] border border-gray-800 text-gray-300 text-xs font-mono rounded-md shadow-sm"
                        >
              {skill}
            </span>
                    ))}
                </div>
            </div>

            <div className="pt-4">
                <a
                    href="#projetos"
                    className="px-6 py-3.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 transition-all inline-block hover:-translate-y-0.5 duration-200"
                >
                    Conhecer meu trabalho →
                </a>
            </div>
        </div>
    );
}