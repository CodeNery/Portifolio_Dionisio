import Navbar from "@/components/Navbar";
import HeroInfo from "@/components/HeroInfo";
import HeroVisual from "@/components/HeroVisual";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] selection:bg-[var(--primary)]/30 antialiased flex flex-col justify-between">

            {/* Menu Superior */}
            <Navbar />

            {/* Seção Principal (Dobra 1) - Reconfigurada para 12 Colunas */}
            <main className="max-w-7xl w-full mx-auto px-6 py-12 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">

                {/* Lado do Texto */}
                <div className="md:col-span-5">
                    <HeroInfo />
                </div>

                {/* Lado da Foto e Balões */}
                <div className="md:col-span-7 w-full flex justify-center">
                    <HeroVisual />
                </div>

            </main>

            {/* Vitrine de Projetos (Dobra 2) */}
            <Projects />

            {/* Formulário de Contato e Rodapé (Dobra 3) */}
            <Contact />

        </div>
    );
}
