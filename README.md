# Estética Avançada - Site DEMO

Site profissional para clínica de estética com design premium, foco em conversão via WhatsApp e experiência do usuário otimizada.

## 🎯 Características

- ✅ Design clean e elegante (premium clínica)
- ✅ Totalmente responsivo (mobile-first)
- ✅ SEO otimizado com Schema.org (LocalBusiness + HealthAndBeautyBusiness)
- ✅ Integração WhatsApp para agendamentos
- ✅ Filtros client-side para tratamentos
- ✅ Performance otimizada (Next.js 14 + Image optimization)
- ✅ Acessibilidade (A11y)
- ✅ TypeScript + Tailwind CSS + shadcn/ui

## 📦 Stack Tecnológica

- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Componentes**: shadcn/ui + Radix UI
- **Ícones**: Lucide React
- **Imagens**: next/image (otimização automática)

## 🚀 Instalação e Execução

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Executar produção
npm start
```

Acesse: http://localhost:3000

## 📁 Estrutura do Projeto

```
/
├── app/                        # Rotas Next.js (App Router)
│   ├── layout.tsx             # Layout principal com SEO
│   ├── page.tsx               # Home (com Schema.org)
│   ├── tratamentos/           # Página de tratamentos
│   ├── tecnologias/           # Página de tecnologias
│   ├── contato/               # Formulário de contato
│   ├── sitemap.ts             # Sitemap dinâmico
│   └── robots.ts              # Robots.txt dinâmico
├── components/                 # Componentes reutilizáveis
│   ├── ui/                    # Componentes shadcn/ui
│   ├── header.tsx             # Navegação principal
│   ├── footer.tsx             # Rodapé com info de contato
│   ├── treatment-card.tsx     # Card de tratamento
│   ├── tech-card.tsx          # Card de tecnologia
│   ├── faq-accordion.tsx      # Accordion FAQ
│   ├── cta-section.tsx        # Seção de CTA
│   ├── simple-filter.tsx      # Filtros client-side
│   └── schema-org.tsx         # Schema.org JSON-LD
├── lib/                        # Lógica e configurações
│   ├── constants.ts           # Dados do negócio (EDITAR!)
│   ├── content.ts             # Tratamentos, tecnologias, FAQ
│   ├── whatsapp.ts            # Helpers WhatsApp
│   ├── schema.ts              # Schema.org builders
│   └── utils.ts               # Utilitários (cn)
├── public/
│   └── aesthetic/             # Imagens (BAIXAR!)
└── README.md                   # Este arquivo
```

## ✏️ Checklist de Personalização

### 1. Dados do Negócio (OBRIGATÓRIO)

Edite `/lib/constants.ts`:

```typescript
export const BUSINESS = {
  name: "Estética Avançada",        // ← Altere aqui
  slogan: "...",                     // ← Altere aqui
  whatsapp: "5511999999999",         // ← NÚMERO REAL
  email: "...",                      // ← E-mail real
  phone: "...",                      // ← Telefone real

  address: {                         // ← Endereço real
    street: "...",
    number: "...",
    // ...
  },

  openingHours: [...],               // ← Horários reais

  geo: {                             // ← Coordenadas reais (Google Maps)
    latitude: "...",
    longitude: "..."
  }
};

export const SOCIAL = {              // ← Redes sociais reais
  instagram: "...",
  facebook: "...",
  // ...
};

export const SEO = {
  siteUrl: "https://seusite.com.br", // ← URL real
  // ...
};
```

### 2. Conteúdo (EDITAR CONFORME NECESSÁRIO)

Edite `/lib/content.ts`:

- `facialTreatments[]` - Tratamentos faciais
- `bodyTreatments[]` - Tratamentos corporais
- `technologies[]` - Tecnologias utilizadas
- `testimonials[]` - Depoimentos reais
- `faqs[]` - Perguntas frequentes

**Atenção**: Remova marcações DEMO, ajuste durações, valores, etc.

### 3. Imagens (OBRIGATÓRIO)

**Opção 1: Baixar do Unsplash (RECOMENDADO)**

Siga as instruções em `/public/aesthetic/DOWNLOAD_IMAGES.md`

**Opção 2: Usar suas próprias imagens**

Salve em `/public/aesthetic/` com os nomes:
- `hero.jpg` (1920x1080 ou maior)
- `clinic-1.jpg` até `clinic-6.jpg`
- `tech-1.jpg` até `tech-4.jpg`
- `results-1.jpg` até `results-6.jpg` (opcional)

**Formato**: JPEG otimizado (< 500KB cada)

### 4. Cores (OPCIONAL)

Edite `/tailwind.config.ts` se quiser mudar a paleta:

```typescript
colors: {
  amber: { ... },  // ← Cor principal (dourado)
  // Adicione suas cores personalizadas
}
```

### 5. SEO e Metadata

- Edite títulos e descrições em cada `page.tsx`
- Ajuste keywords no `layout.tsx` principal
- Verifique Schema.org em `/lib/schema.ts`

### 6. Integração Google Maps (OPCIONAL)

No arquivo `/app/contato/page.tsx`, substitua o placeholder do mapa por:

```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!..."
  width="100%"
  height="256"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
```

## 🔗 Integração WhatsApp

O site usa helpers em `/lib/whatsapp.ts` para gerar links do WhatsApp:

- `getBookingLink(tratamento?)` - Agendamento
- `getContactLink(assunto?)` - Contato geral
- `getDeveloperLink()` - Link "Quero um site igual" (Lucas)

**IMPORTANTE**: Todos os CTAs direcionam para WhatsApp do negócio, exceto o link do desenvolvedor no footer.

## 📱 Link "Quero um Site Igual"

O footer inclui um link discreto:

```
Site desenvolvido por Lucas Antunes Ferreira • Quero um site assim
```

Ao clicar, abre WhatsApp do Lucas (5521996805944) com mensagem pré-formatada.

**Não remova este link** - faz parte do acordo de desenvolvimento.

## 🎨 Componentes Principais

### TreatmentCard
Exibe tratamento com:
- Imagem
- Nome e descrição
- "Para quem é"
- Duração
- CTA "Agendar Avaliação"

### TechCard
Exibe tecnologia com:
- Imagem
- Nome
- O que é / Finalidade / Para quem / Observações

### FAQAccordion
Accordion para perguntas frequentes (baseado em shadcn/ui)

### CTASection
Seção de conversão com:
- Título e descrição customizáveis
- Botões "Agendar" e "Tirar Dúvidas"

### SimpleFilter
Filtros client-side para tratamentos por objetivo

## 🌐 Deploy (Vercel)

1. Crie conta no [Vercel](https://vercel.com)
2. Conecte seu repositório GitHub
3. Configure:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Deploy automático a cada push!

**Variáveis de ambiente**: Nenhuma necessária (tudo está em constants.ts)

## ⚡ Performance

- Next.js Image Optimization (automático)
- Lazy loading de imagens
- Code splitting automático
- CSS otimizado via Tailwind
- Fontes otimizadas (next/font)

## ♿ Acessibilidade

- Navegação por teclado
- ARIA labels
- Contraste adequado (WCAG AA)
- Textos alternativos em imagens

## 📊 SEO

✅ Sitemap dinâmico (`/sitemap.xml`)
✅ Robots.txt dinâmico (`/robots.txt`)
✅ Meta tags otimizadas
✅ Open Graph (redes sociais)
✅ Schema.org (LocalBusiness + HealthAndBeautyBusiness)
✅ URLs amigáveis

## 🛡️ Compliance

- **ANVISA**: Textos não prometem "cura" ou "resultado garantido"
- **Ética**: Contraindicações mencionadas
- **Transparência**: Duração/sessões marcadas como DEMO
- **Responsabilidade**: Tecnologias explicadas sem sensacionalismo

## 📝 Licença

Este é um projeto DEMO desenvolvido por Lucas Antunes Ferreira.

**Uso**:
- ✅ Personalização para seu negócio
- ✅ Deploy em produção
- ✅ Modificações de conteúdo e estilo
- ❌ Revenda como template
- ❌ Remoção do crédito do desenvolvedor

## 🤝 Suporte

Dúvidas ou precisa de customizações?

**Lucas Antunes Ferreira**
WhatsApp: +55 21 99680-5944
Link direto: [Clique aqui para WhatsApp](https://wa.me/5521996805944?text=Olá%20Lucas!%20Tenho%20interesse%20em%20um%20site%20profissional)

---

## 🎯 Próximos Passos (Após Personalizar)

1. ✅ Editar `/lib/constants.ts` com dados reais
2. ✅ Baixar imagens em `/public/aesthetic/`
3. ✅ Editar conteúdo em `/lib/content.ts`
4. ✅ Testar WhatsApp (enviar mensagens de teste)
5. ✅ Verificar responsividade (mobile/tablet/desktop)
6. ✅ Fazer build (`npm run build`)
7. ✅ Deploy no Vercel
8. ✅ Configurar domínio personalizado
9. ✅ Verificar Google Search Console
10. ✅ Adicionar Google Analytics (opcional)

**Bom uso e ótimos negócios! 🚀**
