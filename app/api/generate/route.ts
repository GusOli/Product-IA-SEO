import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    // 1. Pegamos os dados que o frontend nos enviou (nome, categoria, características, etc.)
    const data = await req.json();
    const { nome, categoria, publicoAlvo, tomDeVoz, objetivo, caracteristicas } = data;

    // 2. Buscamos a Chave de API do Gemini das variáveis de ambiente (.env.local)
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY não configurada no servidor. Crie o arquivo .env.local na raiz com a chave." },
        { status: 500 }
      );
    }

    // 3. Montamos o prompt (instrução) que ensina o Gemini a agir como especialista
    const prompt = `Você é um Copywriter especialista em SEO para E-commerce.
Gere conteúdo otimizado para SEO para o seguinte produto com base nas informações abaixo:
- Nome do produto: ${nome}
- Categoria: ${categoria}
- Público-alvo: ${publicoAlvo}
- Tom de voz a ser utilizado: ${tomDeVoz}
- Objetivo principal: ${objetivo}
- Características principais: ${caracteristicas}

Você deve responder rigorosamente no formato JSON especificado, preenchendo todos os campos em português do Brasil:
1. "descricao": Uma descrição de produto rica, persuasiva e otimizada para SEO (cerca de 2 ou 3 parágrafos).
2. "metaTitle": Um Meta Title atrativo otimizado para buscadores (máximo 60 caracteres).
3. "metaDescription": Uma Meta Description persuasiva para atrair cliques nos resultados de busca (máximo 160 caracteres).
4. "faqs": Uma lista contendo de 3 a 4 perguntas e respostas frequentes (FAQs) que um cliente em potencial faria sobre o produto.
5. "altTexts": Uma lista contendo 3 sugestões de Alt Text (texto alternativo descritivo e com palavras-chave relevantes) para as imagens desse produto.`;

    // 4. Fazemos a chamada HTTP para a API oficial do Gemini
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            // Força a resposta a ser um JSON estruturado
            responseMimeType: "application/json",
            // Definimos o Schema exato de dados que queremos receber de volta
            responseSchema: {
              type: "OBJECT",
              properties: {
                descricao: { type: "STRING" },
                metaTitle: { type: "STRING" },
                metaDescription: { type: "STRING" },
                faqs: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      pergunta: { type: "STRING" },
                      resposta: { type: "STRING" },
                    },
                    required: ["pergunta", "resposta"],
                  },
                },
                altTexts: {
                  type: "ARRAY",
                  items: { type: "STRING" },
                },
              },
              required: ["descricao", "metaTitle", "metaDescription", "faqs", "altTexts"],
            },
          },
        }),
      }
    );

    // Se a chamada à API do Gemini falhar
    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `Erro na API do Gemini: ${response.statusText}. Detalhes: ${errorText}` },
        { status: response.status }
      );
    }

    const json = await response.json();
    
    // O texto gerado (que é uma string contendo nosso JSON) vem em candidates[0].content.parts[0].text
    const candidateText = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      return NextResponse.json(
        { error: "Nenhum conteúdo retornado pelo modelo do Gemini." },
        { status: 500 }
      );
    }

    // Fazemos o parse da string do JSON para um objeto JavaScript e devolvemos ao frontend
    const generatedData = JSON.parse(candidateText);
    return NextResponse.json(generatedData);
  } catch (error: any) {
    console.error("Erro na geração:", error);
    return NextResponse.json(
      { error: `Erro interno no servidor: ${error.message || error}` },
      { status: 500 }
    );
  }
}
