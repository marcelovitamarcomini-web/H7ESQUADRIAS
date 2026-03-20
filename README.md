# H7 ESQUADRIAS

Site institucional em React + Vite, com foco em conversao por WhatsApp, visual premium e estrutura preparada para expansao futura.

## Rodar o projeto

```bash
npm install
npm run dev
```

## Build de producao

```bash
npm run build
```

## Onde editar o conteudo principal

- Numero e mensagem do WhatsApp: `src/data/siteContent.ts`
- Textos institucionais, secoes e cards: `src/data/siteContent.ts`
- Layout e componentes da pagina: `src/App.tsx`
- Estilos e responsividade: `src/App.css` e `src/index.css`
- Marca grafica provisoria: `public/brand-mark.svg`

## Observacoes importantes

- O projeto foi configurado com um numero de WhatsApp de exemplo. Troque pelo numero oficial da empresa em `src/data/siteContent.ts`.
- A identidade visual foi criada com base no briefing, porque a logo original da H7 nao estava presente no workspace no momento da implementacao.
- A galeria ja esta pronta para receber imagens reais. Hoje ela usa composicoes visuais premium para manter o layout funcional mesmo sem fotos finais.
