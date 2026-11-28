# Guia Avançado do Eletricista PRO

Aplicação web estática construída com **React**, **TypeScript**, **Tailwind CSS v4** e **Vite**, pronta para publicação no **Vercel** via **GitHub**.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
```

## Publicação no GitHub + Vercel

1. Suba os arquivos do projeto para o seu repositório no GitHub (não é necessário enviar `node_modules/` nem `dist/`, pois ambos estão no `.gitignore`).
2. No Vercel, clique em **Add New... → Project** e importe o repositório do GitHub.
3. Utilize as seguintes configurações:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:** nenhuma variável é obrigatória.
4. Clique em **Deploy**.
