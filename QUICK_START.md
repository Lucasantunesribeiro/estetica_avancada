# 🚀 Quick Start - Estética Avançada

## Primeiros Passos (5 minutos)

### 1. Editar Dados do Negócio

Abra `/lib/constants.ts` e altere:

```typescript
export const BUSINESS = {
  name: "SEU NOME AQUI",
  whatsapp: "5511999999999", // SEU WHATSAPP
  email: "seuemail@exemplo.com",
  // ... resto dos dados
};
```

### 2. Baixar Imagens

Vá em `/public/aesthetic/DOWNLOAD_IMAGES.md` e siga as instruções.

OU use placeholder temporário:
```bash
# Já está feito! Imagens placeholder estão em /public/aesthetic/
```

### 3. Rodar o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📄 Páginas Disponíveis

- `/` - Home (hero, tratamentos, tecnologias, depoimentos, FAQ)
- `/tratamentos` - Lista de tratamentos com filtros
- `/tecnologias` - Tecnologias utilizadas
- `/contato` - Formulário de contato via WhatsApp

## ⚡ Principais Funcionalidades

✅ **WhatsApp Integrado**: Todos os CTAs abrem WhatsApp com mensagem pré-formatada
✅ **Filtros Client-side**: Página /tratamentos tem filtros por objetivo
✅ **SEO Completo**: Schema.org, sitemap, robots.txt
✅ **Responsivo**: Funciona perfeitamente em mobile, tablet e desktop
✅ **Performance**: Next.js Image optimization, lazy loading
✅ **Acessibilidade**: ARIA labels, navegação por teclado

## 🎯 Personalize Agora

1. **Urgente**: Editar `/lib/constants.ts` (WhatsApp, nome, endereço)
2. **Importante**: Editar `/lib/content.ts` (tratamentos, depoimentos)
3. **Recomendado**: Baixar imagens reais em `/public/aesthetic/`

## 📦 Deploy Rápido (Vercel)

1. Push para GitHub
2. Importe no Vercel (https://vercel.com)
3. Deploy automático!

## 🆘 Precisa de Ajuda?

**Lucas Antunes Ferreira**
WhatsApp: +55 21 99680-5944

---

**Checklist completo**: Veja `CHECKLIST.md`
**Documentação completa**: Veja `README.md`
