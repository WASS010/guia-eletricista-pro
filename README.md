# Guia Avançado do Eletricista PRO

Aplicação web estática construída com **React 19**, **TypeScript**, **Tailwind CSS v4** e **Vite**, pronta para publicação no **GitHub** e hospedagem na **Vercel / v0**.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Para validar tipos e gerar o build de produção:

```bash
npm run lint
npm run build
```

## 1. Publicar no GitHub

No diretório raiz do projeto, execute:

```bash
git init
git add .
git commit -m "chore: prepara projeto Guia Eletricista PRO para producao"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

> Os diretórios `node_modules/`, `dist/` e arquivos locais já estão ignorados no `.gitignore`.

## 2. Hospedar na Vercel / v0

1. Acesse sua conta na **Vercel** (ou importe o repositório diretamente pelo painel integrado da **v0 / Vercel**).
2. Selecione **Add New... → Project** e conecte o repositório publicado no GitHub.
3. As configurações já estão automatizadas em `vercel.json`:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:** nenhuma variável de ambiente é necessária.
4. Clique em **Deploy**.

### Alternativa via CLI da Vercel

```bash
npx vercel --prod
```
