# ProductSEO AI

Landing page / ferramenta para gerar conteúdo SEO de produtos com IA (descrições, meta titles, meta descriptions, FAQs e alt texts).

**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Como rodar

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000

## Estrutura

```
app/
  layout.tsx      -> fontes (Space Grotesk, Inter, JetBrains Mono) e metadata
  page.tsx         -> header, hero e a "bancada" (form + resultados)
  globals.css      -> estilos globais, foco de teclado, reduced motion
components/
  ContentForm.tsx  -> formulário com todos os campos pedidos
  ResultsConsole.tsx -> painel de resultados estilo console (vazio / carregando / placeholder)
  Workbench.tsx    -> liga o formulário ao painel de resultados (estado local)
  NeuralField.tsx  -> constelação animada de fundo, inspirada na logo
  types.ts         -> tipos do formulário
public/
  logo.png         -> logo enviada
```

## Sobre esta etapa

Esta é a primeira etapa: apenas a interface (LP + formulário + painel de resultados).
O botão "Gerar conteúdo" simula um carregamento e mostra o painel de resultados
pronto para receber a integração com a IA na próxima etapa — por enquanto ele
não gera conteúdo real.

## Paleta e tipografia

- **Fundo:** `#050308` (ink) com painéis em `#120a1f` / `#1b1030`
- **Acento:** gradiente violeta `#7c3aed → #a855f7 → #c084fc`
- **Texto:** branco levemente lavanda `#f5f2fb`, texto secundário `#a99fc2`
- **Fontes:** Space Grotesk (títulos), Inter (corpo), JetBrains Mono (labels e console)
