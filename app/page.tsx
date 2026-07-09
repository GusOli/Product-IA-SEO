import Image from "next/image";
import NeuralField from "@/components/NeuralField";
import Workbench from "@/components/Workbench";

export default function Home() {
  return (
    
    <main className="relative min-h-screen overflow-hidden bg-ink">
      <NeuralField />

      <div className="relative mx-auto flex max-w-6xl flex-col px-6 pb-24 pt-10 sm:px-8">


        <section className="mx-auto mt-16 max-w-2xl text-center sm:mt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-violet-light">
            ✨ Conteúdo gerado por IA
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-paper sm:text-5xl">
            Gere conteúdo SEO para{" "}
            <span className="bg-grad-cta bg-clip-text text-transparent">
              produtos
            </span>{" "}
            com IA
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-balance text-base text-mist sm:text-lg">
            Crie descrições, meta titles, meta descriptions, FAQs e alt texts
            em segundos.
          </p>
        </section>

        <section className="mt-14 sm:mt-16">
          <Workbench />
        </section>
      </div>
    </main>
  );
}
