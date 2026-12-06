# Lunária · Ano Pessoal

![Telas da calculadora de Ano Pessoal: a página inicial, o resultado do Ano Pessoal 5 e o passo de captura de e-mail e WhatsApp](docs/banner.png)

Funil de captação **white-label** para numerólogas e terapeutas holísticas. A visitante informa o nome completo e a data de nascimento, deixa e-mail e WhatsApp e vê na hora o seu **Ano Pessoal**: o número do ciclo, o tema do ano e o que ele pede em dinheiro, trabalho e amor. O resultado pode ser enviado pelo WhatsApp, por e-mail, copiado ou impresso em PDF.

A demonstração usa a marca fictícia **Lunária**, com a numeróloga fictícia **Helena Duarte**. Nomes, contatos e cadastros são dados de exemplo.

**Demo:** https://renanfrontend.github.io/lunaria-ano-pessoal/

## White-label

Toda a identidade da profissional fica em [`src/config/brand.ts`](src/config/brand.ts), um objeto tipado com `as const satisfies FunnelBrand`: nome, monograma, credenciais, handle e link da rede social, frase de assinatura, link de checkout, foto e prefixo do CSV exportado. Para entregar o funil a outra profissional, basta trocar esse objeto.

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

Cada push na `main` publica no GitHub Pages (branch `gh-pages`) pelo workflow `.github/workflows/deploy.yml`, que gera o build com `BASE_PATH=/<nome-do-repositório>/`, lido de `github.event.repository.name`. Assim o deploy continua certo mesmo se o repositório for renomeado.

Para outro host, como a Vercel, basta importar o repositório: sem `BASE_PATH`, o build usa a raiz `/`.

### Foto de perfil

Salve a foto em `public/` (por exemplo `public/perfil.jpg`) e preencha `photoPath: 'perfil.jpg'` em `src/config/brand.ts`. O caminho respeita o `base` do Vite. Sem a foto, a página mostra o monograma definido em `monogram`.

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
