export type ProductFormData = {
  nome: string;
  categoria: string;
  publicoAlvo: string;
  caracteristicas: string;
  tomDeVoz: string;
  objetivo: string;
};

export const initialFormData: ProductFormData = {
  nome: "",
  categoria: "",
  publicoAlvo: "",
  caracteristicas: "",
  tomDeVoz: "",
  objetivo: "",
};

// 1. Adicionamos o estado "error" ao status de geração
export type GenerationStatus = "idle" | "loading" | "done" | "error";
// 2. Criamos o tipo para um item de FAQ
export type FAQItem = {
  pergunta: string;
  resposta: string;
};
// 3. Criamos o tipo para a resposta estruturada completa do Gemini
export type GeneratedContent = {
  descricao: string;
  metaTitle: string;
  metaDescription: string;
  faqs: FAQItem[];
  altTexts: string[];
};