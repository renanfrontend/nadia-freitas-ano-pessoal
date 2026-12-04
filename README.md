# Ano Pessoal — Nádia Freitas · Numerologia

![Telas da calculadora de Ano Pessoal: a página inicial, o resultado do Ano Pessoal 5 e o passo de captura de e-mail e WhatsApp](docs/banner.png)

Funil de captação para a numeróloga **Nádia Freitas** ([@nadiafreitasnumerologia](https://www.instagram.com/nadiafreitasnumerologia)). A visitante informa o nome completo e a data de nascimento, deixa e-mail e WhatsApp e vê na hora o seu **Ano Pessoal**: o número do ciclo, o tema do ano e o que ele pede em dinheiro, trabalho e amor. O resultado pode ser enviado pelo WhatsApp, por e-mail, copiado ou impresso em PDF.

**Demo:** https://renanfrontend.github.io/nadia-freitas-ano-pessoal/

## Stack

| Camada | Tecnologia |
| --- | --- |
| UI | React 18, Tailwind CSS 3, lucide-react |
| Linguagem | TypeScript 5 em modo `strict` |
| Build | Vite 5 |
| Deploy | GitHub Pages via GitHub Actions |

## Funcionalidades

- **Funil em 2 passos até o resultado:** dados de nascimento e depois contato, com indicador de passo e microcopy pensado para conversão no celular.
- **Cálculo pitagórico do Ano Pessoal:** dia + mês + ano do ciclo vigente reduzidos a um dígito. O ciclo é contado a partir do último aniversário, e a conta aparece na tela.
- **Leitura do ano:** visão geral, trabalho e dinheiro, amor e relacionamentos, o padrão a quebrar e um checklist de ações para cada um dos 9 anos.
- **Prévia dos 9 ciclos:** seletor interativo para a visitante conhecer os outros anos.
- **Captura de lead:** e-mail e WhatsApp com máscara brasileira, opção para telefone do exterior e aviso de privacidade.
- **Compartilhamento:** WhatsApp (`wa.me`), e-mail (`mailto:`), copiar com fallback para navegadores antigos e impressão em PDF.
- **Painel de cadastros:** lista os leads da sessão e exporta em CSV.
- **FAQ** em acordeão e chamada para o atendimento completo.

## Rodar localmente

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # checagem de tipos (tsc) + build de produção
npm run preview
```

## Deploy

Cada push na `main` publica no GitHub Pages (branch `gh-pages`) pelo workflow `.github/workflows/deploy.yml`, que gera o build com `BASE_PATH=/nadia-freitas-ano-pessoal/`.

Para outro host, como a Vercel, basta importar o repositório: sem `BASE_PATH`, o build usa a raiz `/`.

### Foto de perfil

Salve a foto em `public/nadia-perfil.jpg` e inicie o estado `profilePhotoUrl` com `` `${import.meta.env.BASE_URL}nadia-perfil.jpg` `` em `src/App.tsx`. Sem a foto, a página mostra o monograma **NF**.

## Limitações conhecidas

Este é um protótipo só de front-end:

- Os leads ficam **apenas na memória da sessão**. Ao recarregar a página, eles somem. O painel de cadastros serve para demonstração e não deve ficar público em produção.
- O envio por WhatsApp e e-mail abre o app da própria visitante. Não há disparo automático.

## Próximos passos

- [ ] Persistir os leads (Supabase ou planilha via webhook) e proteger o painel com autenticação.
- [ ] Disparo automático do resultado (API do WhatsApp Business / e-mail transacional).
- [ ] Separar `App.tsx` em domínio (cálculo), conteúdo (textos dos 9 anos) e componentes de UI, com testes unitários do cálculo.
- [ ] Pixel / GA4 nos eventos do funil para medir a conversão de cada passo.

## Autoria

Desenvolvido por [Renan Augusto](https://renanaugusto.com.br) · [GitHub](https://github.com/renanfrontend)
