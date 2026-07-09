"use client";

import { useState } from "react";
import ContentForm from "./ContentForm";
import ResultsConsole from "./ResultsConsole";
import { GenerationStatus, initialFormData, ProductFormData, GeneratedContent } from "./types";

export default function Workbench() {
  const [formData, setFormData] = useState<ProductFormData>(initialFormData);
  const [status, setStatus] = useState<GenerationStatus>("idle");
  
  // 1. Criamos os estados para guardar o conteúdo gerado e possíveis erros
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 2. Tornamos a função assíncrona (async) para usar o fetch/await
  async function handleSubmit() {
    setStatus("loading");
    setError(null);
    setGeneratedContent(null);

    try {
      // Fazemos a chamada HTTP para a rota que criamos
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      // Se o servidor retornar algum erro (ex: 500 ou 404), tratamos aqui
      if (!response.ok) {
        throw new Error(result.error || "Ocorreu um erro ao gerar o conteúdo.");
      }

      // Se deu certo, salvamos os dados e mudamos o status para "done"
      setGeneratedContent(result);
      setStatus("done");
    } catch (err: any) {
      // Se deu erro, salvamos a mensagem de erro e mudamos para "error"
      setError(err.message || "Erro de conexão com o servidor.");
      setStatus("error");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      <ContentForm
        data={formData}
        onChange={setFormData}
        onSubmit={handleSubmit}
        isLoading={status === "loading"}
      />
      {/* 3. Passamos as novas variáveis como propriedades (props) para o terminal de resultados */}
      <ResultsConsole status={status} content={generatedContent} error={error} />
    </div>
  );
}
