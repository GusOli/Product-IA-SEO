"use client";

import { useState } from "react";
import { GenerationStatus, GeneratedContent } from "./types";

type Props = {
  status: GenerationStatus;
  content: GeneratedContent | null;
  error: string | null;
};

// Linhas de progresso que aparecem enquanto a IA trabalha
const LOADING_LINES = [
  "lendo dados do produto...",
  "analisando público-alvo e tom de voz...",
  "estruturando conteúdo para SEO...",
  "gerando descrição persuasiva...",
  "otimizando meta titles e meta descriptions...",
  "formulando perguntas frequentes...",
  "elaborando alt texts para imagens...",
];

export default function ResultsConsole({ status, content, error }: Props) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel2/70 shadow-glow backdrop-blur min-h-[500px]">
      <div className="flex items-center gap-2 border-b border-line px-5 py-4">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#facc15]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]/70" />
        <span className="ml-3 font-mono text-xs tracking-wide text-mist">
          resultados.output
        </span>
      </div>

      <div className="console-scroll flex-1 overflow-y-auto p-6 font-mono text-sm leading-relaxed text-mist">
        {status === "idle" && <EmptyState />}
        {status === "loading" && <LoadingState />}
        {status === "error" && <ErrorState message={error} />}
        {status === "done" && content && <DoneState content={content} />}
      </div>
    </div>
  );
}

function PromptLine({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex gap-2 text-mist">
      <span className="text-violet-bright">{">"}</span>
      <span>{children}</span>
    </p>
  );
}

// Subcomponente de Botão de Copiar inteligente com feedback visual
function CopyButton({ text, label = "Copiar" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <button
      onClick={handleCopy}
      type="button"
      className="flex items-center gap-1.5 rounded-md border border-line bg-ink/80 px-3 py-1.5 text-xs text-mist hover:border-violet-bright hover:text-paper active:scale-95 transition-all duration-200"
    >
      {copied ? (
        <>
          <svg
            className="h-3.5 w-3.5 text-green-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-green-400 font-semibold">Copiado!</span>
        </>
      ) : (
        <>
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
            />
          </svg>
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

function EmptyState() {
  const slots = [
    "Descrição do produto",
    "Meta title",
    "Meta description",
    "FAQs",
    "Alt texts das imagens",
  ];
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-3">
        <PromptLine>aguardando dados do produto</PromptLine>
        <p className="pl-4 text-mist/60 font-body">
          Preencha o formulário e clique em{" "}
          <span className="text-violet-bright font-semibold">Gerar conteúdo</span> para rodar a IA do Gemini.
        </p>
      </div>

      <div className="mt-8 space-y-2 border-t border-dashed border-line pt-6">
        {slots.map((slot) => (
          <div key={slot} className="flex items-center gap-3 text-mist/40 font-body">
            <span className="h-1.5 w-1.5 rounded-full bg-line" />
            <span>{slot}</span>
            <span className="h-px flex-1 bg-line/60" />
          </div>
        ))}
      </div>

      <p className="mt-6">
        <span className="text-violet-bright">$</span>{" "}
        <span className="animate-blink">_</span>
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="space-y-4">
      {LOADING_LINES.map((line, i) => (
        <p
          key={line}
          className="flex gap-2 text-mist opacity-0 animate-[fadein_0.3s_ease_forwards]"
          style={{ animationDelay: `${i * 0.7}s` }}
        >
          <span className="text-violet-bright">{">"}</span>
          <span>{line}</span>
        </p>
      ))}
      <style>{`
        @keyframes fadein { to { opacity: 0.8; } }
      `}</style>
      <p className="pt-2 text-violet-bright">
        <span className="animate-blink">▍</span>
        <span className="text-xs text-mist/60 font-body ml-2">Consultando o Gemini API...</span>
      </p>
    </div>
  );
}

// Exibição amigável de erros
function ErrorState({ message }: { message: string | null }) {
  return (
    <div className="space-y-4 font-body">
      <div className="flex items-center gap-2 text-red-400 font-mono">
        <span>{">"}</span>
        <span className="font-semibold uppercase tracking-wider">Falha na Geração de Conteúdo</span>
      </div>
      <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-5 text-red-200">
        <p className="text-sm font-semibold mb-2">Detalhes do erro:</p>
        <p className="font-mono text-xs bg-black/40 p-3 rounded border border-red-500/10 overflow-x-auto whitespace-pre-wrap leading-relaxed">
          {message || "Ocorreu um erro desconhecido ao tentar acessar o servidor ou processar os dados do Gemini."}
        </p>
        <p className="text-xs text-red-300/80 mt-4 leading-relaxed">
          Dica: Se o erro for relacionado à chave de API, certifique-se de que você criou o arquivo <code className="font-mono bg-black/30 px-1 rounded text-red-200">.env.local</code> na raiz do projeto com o conteúdo <code className="font-mono bg-black/30 px-1 rounded text-red-200">GEMINI_API_KEY=sua_chave_aqui</code>.
        </p>
      </div>
    </div>
  );
}

// Tela de sucesso que exibe o conteúdo gerado
function DoneState({ content }: { content: GeneratedContent }) {
  return (
    <div className="space-y-8 font-body text-paper">
      <div>
        <PromptLine>
          <span className="font-mono text-xs text-violet-bright">CONTEÚDO GERADO COM SUCESSO</span>
        </PromptLine>
      </div>

      {/* Seção 1: Descrição */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-line pb-2">
          <h3 className="font-display font-semibold text-violet-light tracking-wide text-[15px]">
            📝 Descrição Otimizada
          </h3>
          <CopyButton text={content.descricao} />
        </div>
        <div className="prose prose-invert max-w-none text-mist text-sm leading-relaxed whitespace-pre-wrap bg-ink/30 border border-line rounded-xl p-4 sm:p-5">
          {content.descricao}
        </div>
      </section>

      {/* Seção 2: Pré-visualização no Google */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-line pb-2">
          <h3 className="font-display font-semibold text-violet-light tracking-wide text-[15px]">
            🔍 Pré-visualização no Google (Google Snippet)
          </h3>
          <div className="flex gap-2">
            <CopyButton text={`Title: ${content.metaTitle}\nDescription: ${content.metaDescription}`} label="Copiar Ambos" />
          </div>
        </div>
        
        {/* Card simulando o Google Search */}
        <div className="rounded-xl border border-line bg-[#100b21] p-5 shadow-inner">
          <div className="text-xs text-[#bdc1c6] font-sans truncate mb-1">
            https://seusite.com.br <span className="text-[#9aa0a6] text-[10px]">› produto</span>
          </div>
          <h4 className="text-xl text-[#8ab4f8] font-sans hover:underline cursor-pointer font-medium leading-snug break-words">
            {content.metaTitle}
          </h4>
          <p className="text-sm text-[#bdc1c6] font-sans mt-1.5 leading-relaxed break-words">
            {content.metaDescription}
          </p>
        </div>

        {/* Informações detalhadas de contagem de caracteres */}
        <div className="grid gap-3 pt-2 sm:grid-cols-2 text-xs font-mono">
          <div className="bg-ink/30 border border-line rounded-lg p-3">
            <div className="flex justify-between text-mist/60 mb-1">
              <span>META TITLE</span>
              <span className={content.metaTitle.length > 60 ? "text-yellow-400" : "text-violet-bright"}>
                {content.metaTitle.length} / 60 char
              </span>
            </div>
            <p className="text-paper break-all">{content.metaTitle}</p>
          </div>
          <div className="bg-ink/30 border border-line rounded-lg p-3">
            <div className="flex justify-between text-mist/60 mb-1">
              <span>META DESCRIPTION</span>
              <span className={content.metaDescription.length > 160 ? "text-yellow-400" : "text-violet-bright"}>
                {content.metaDescription.length} / 160 char
              </span>
            </div>
            <p className="text-paper break-all">{content.metaDescription}</p>
          </div>
        </div>
      </section>

      {/* Seção 3: FAQs */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-line pb-2">
          <h3 className="font-display font-semibold text-violet-light tracking-wide text-[15px]">
            ❓ Perguntas Frequentes (FAQs)
          </h3>
          <CopyButton
            text={content.faqs.map((f) => `P: ${f.pergunta}\nR: ${f.resposta}`).join("\n\n")}
            label="Copiar Todas"
          />
        </div>
        <div className="space-y-3">
          {content.faqs.map((faq, i) => (
            <div key={i} className="bg-ink/30 border border-line rounded-xl p-4 space-y-1.5 hover:border-violet/40 transition-colors">
              <p className="font-semibold text-violet-bright text-[13px] flex gap-2">
                <span className="font-mono text-xs opacity-75">Q{i + 1}:</span>
                <span>{faq.pergunta}</span>
              </p>
              <p className="text-mist text-sm pl-6 leading-relaxed">
                {faq.resposta}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Seção 4: Alt Texts das Imagens */}
      <section className="space-y-3">
        <div className="flex items-center justify-between border-b border-line pb-2">
          <h3 className="font-display font-semibold text-violet-light tracking-wide text-[15px]">
            🖼️ Alt Texts para Imagens
          </h3>
          <CopyButton text={content.altTexts.join("\n")} label="Copiar Todos" />
        </div>
        <div className="space-y-2">
          {content.altTexts.map((alt, i) => (
            <div key={i} className="flex gap-3 bg-ink/30 border border-line rounded-xl p-4 items-center">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet/20 font-mono text-[10px] text-violet-bright font-semibold">
                {i + 1}
              </span>
              <p className="text-sm text-mist italic select-all leading-normal flex-1 font-sans">
                "{alt}"
              </p>
              <CopyButton text={alt} label="Copiar" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
