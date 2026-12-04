# Calculadora de Ano Pessoal — Nádia Freitas

Aplicação web em **React + TypeScript (strict) + Vite + Tailwind CSS** para cálculo interativo de Ano Pessoal, captura de leads (WhatsApp/e-mail), compartilhamento imediato e painel de cadastros com exportação CSV.

## Rodar localmente

```bash
npm install
npm run dev
```

## Publicar em URL pública (Vercel)

1. Suba esta pasta em um repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com), clique em **Add New Project** e importe o repositório.
3. Clique em **Deploy** (a Vercel detecta Vite automaticamente).

## Foto de perfil da Nádia (opcional em produção)

Salve a foto do Instagram em `public/nadia-perfil.jpg` e defina `useState<string | null>('/nadia-perfil.jpg')` em `src/App.tsx`.
