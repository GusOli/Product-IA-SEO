"use client";

import { FormEvent } from "react";
import { ProductFormData } from "./types";

const TONS = [
  "Profissional",
  "Casual e amigável",
  "Persuasivo",
  "Divertido",
  "Sofisticado",
  "Técnico",
];

const OBJETIVOS = [
  "Aumentar conversão",
  "Melhorar ranqueamento (SEO)",
  "Anúncios pagos",
  "Redes sociais",
  "Marketplace (Mercado Livre, Amazon...)",
];

type Props = {
  data: ProductFormData;
  onChange: (data: ProductFormData) => void;
  onSubmit: () => void;
  isLoading: boolean;
};

function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className ?? ""}`}>
      <label
        htmlFor={htmlFor}
        className="font-mono text-[11px] uppercase tracking-[0.14em] text-mist"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function SelectChevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
      fill="none"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const inputClasses =
  "w-full rounded-lg border border-line bg-ink/60 px-4 py-3 text-[15px] text-paper placeholder:text-mist/60 outline-none transition-colors focus:border-violet-bright focus:bg-ink";

export default function ContentForm({ data, onChange, onSubmit, isLoading }: Props) {
  function update<K extends keyof ProductFormData>(key: K, value: ProductFormData[K]) {
    onChange({ ...data, [key]: value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rounded-2xl border border-line bg-panel/80 p-6 shadow-glow backdrop-blur sm:p-8"
    >
      <div className="mb-6 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-violet-bright" />
        <h2 className="font-display text-lg font-semibold text-paper">
          Dados do produto
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nome do produto" htmlFor="nome">
          <input
            id="nome"
            required
            className={inputClasses}
            placeholder="Ex: Tênis Runner Pro X"
            value={data.nome}
            onChange={(e) => update("nome", e.target.value)}
          />
        </Field>

        <Field label="Categoria" htmlFor="categoria">
          <input
            id="categoria"
            required
            className={inputClasses}
            placeholder="Ex: Calçados esportivos"
            value={data.categoria}
            onChange={(e) => update("categoria", e.target.value)}
          />
        </Field>

        <Field label="Público-alvo" htmlFor="publico">
          <input
            id="publico"
            required
            className={inputClasses}
            placeholder="Ex: Corredores amadores, 20-40 anos"
            value={data.publicoAlvo}
            onChange={(e) => update("publicoAlvo", e.target.value)}
          />
        </Field>

        <Field label="Tom de voz" htmlFor="tom">
          <div className="relative">
            <select
              id="tom"
              required
              className={`${inputClasses} appearance-none pr-10`}
              value={data.tomDeVoz}
              onChange={(e) => update("tomDeVoz", e.target.value)}
            >
              <option value="" disabled>
                Selecione um tom
              </option>
              {TONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </Field>

        <Field label="Objetivo" htmlFor="objetivo">
          <div className="relative">
            <select
              id="objetivo"
              required
              className={`${inputClasses} appearance-none pr-10`}
              value={data.objetivo}
              onChange={(e) => update("objetivo", e.target.value)}
            >
              <option value="" disabled>
                Selecione um objetivo
              </option>
              {OBJETIVOS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </Field>

        <Field
          label="Características"
          htmlFor="caracteristicas"
          className="sm:col-span-2"
        >
          <textarea
            id="caracteristicas"
            required
            rows={3}
            className={`${inputClasses} resize-none`}
            placeholder="Ex: Amortecimento em gel, solado antiderrapante, cabedal respirável"
            value={data.caracteristicas}
            onChange={(e) => update("caracteristicas", e.target.value)}
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-grad-cta px-6 py-4 font-display text-[15px] font-semibold text-ink shadow-glow-sm transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
      >
        <span aria-hidden="true">{isLoading ? "⏳" : "✨"}</span>
        {isLoading ? "Gerando conteúdo..." : "Gerar conteúdo"}
      </button>
    </form>
  );
}
