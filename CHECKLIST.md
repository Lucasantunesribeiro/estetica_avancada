# ✅ Checklist de Personalização - Estética Avançada

Use este checklist para garantir que personalizou tudo antes de colocar o site no ar.

## 📋 Configurações Básicas

- [ ] **Nome do negócio** editado em `/lib/constants.ts` (linha 2)
- [ ] **Slogan** editado em `/lib/constants.ts` (linha 3)
- [ ] **WhatsApp do negócio** configurado (formato: 5511999999999)
- [ ] **E-mail** configurado
- [ ] **Telefone** configurado
- [ ] **Endereço completo** editado (rua, número, cidade, CEP)
- [ ] **Coordenadas GPS** atualizadas (use Google Maps)
- [ ] **Horários de atendimento** editados
- [ ] **URL do site** configurada em `SEO.siteUrl`

## 🌐 Redes Sociais

- [ ] Instagram configurado em `/lib/constants.ts` (SOCIAL.instagram)
- [ ] Facebook configurado (se aplicável)
- [ ] YouTube configurado (se aplicável)
- [ ] Outros links adicionados

## 🖼️ Imagens

- [ ] **hero.jpg** baixada e salva em `/public/aesthetic/`
- [ ] **clinic-1.jpg até clinic-6.jpg** baixadas
- [ ] **tech-1.jpg até tech-4.jpg** baixadas
- [ ] **results-1.jpg até results-6.jpg** baixadas (opcional)
- [ ] Todas as imagens otimizadas (< 500KB cada)
- [ ] Todas são JPEG (não PNG)

## 📝 Conteúdo

### Tratamentos Faciais
- [ ] Revisar lista em `/lib/content.ts` (facialTreatments)
- [ ] Remover tratamentos que você não oferece
- [ ] Adicionar tratamentos que faltam
- [ ] Ajustar descrições, durações e "para quem é"
- [ ] Atualizar imagens (se necessário)

### Tratamentos Corporais
- [ ] Revisar lista em `/lib/content.ts` (bodyTreatments)
- [ ] Remover tratamentos que você não oferece
- [ ] Adicionar tratamentos que faltam
- [ ] Ajustar descrições e durações

### Tecnologias
- [ ] Revisar lista em `/lib/content.ts` (technologies)
- [ ] Remover tecnologias que você não usa
- [ ] Adicionar tecnologias que faltam
- [ ] Ajustar descrições técnicas (sem prometer milagres!)
- [ ] Verificar observações e contraindicações

### Depoimentos
- [ ] **CRÍTICO**: Substituir depoimentos DEMO por reais
- [ ] Pedir autorização dos clientes
- [ ] Usar apenas primeiro nome + inicial do sobrenome
- [ ] Incluir tratamento realizado

### FAQ
- [ ] Revisar todas as perguntas em `/lib/content.ts` (faqs)
- [ ] Remover marcações "(DEMO)"
- [ ] Ajustar políticas (cancelamento, pagamento, etc.)
- [ ] Adicionar perguntas específicas do seu negócio

## 🎨 Design (Opcional)

- [ ] Cores principais ajustadas em `/tailwind.config.ts`
- [ ] Fontes personalizadas (se necessário)
- [ ] Logo adicionado (se tiver)

## 🔧 Funcionalidades

- [ ] Testar botão "Agendar Avaliação" (abre WhatsApp?)
- [ ] Testar formulário de contato (monta mensagem correta?)
- [ ] Testar filtros na página `/tratamentos`
- [ ] Testar navegação mobile (menu hamburguer)
- [ ] Testar todos os links do footer

## 🌍 SEO

- [ ] Títulos e descrições revisados em cada `page.tsx`
- [ ] Keywords ajustadas no `app/layout.tsx`
- [ ] Schema.org verificado (nome do negócio, endereço)
- [ ] Sitemap gerado (`npm run build` e verificar `/sitemap.xml`)
- [ ] Robots.txt verificado

## 🗺️ Google Maps (Opcional)

- [ ] Iframe do Google Maps adicionado em `/app/contato/page.tsx`
- [ ] Coordenadas corretas no iframe

## 📱 WhatsApp

- [ ] Número principal testado (envia mensagem?)
- [ ] Mensagens pré-formatadas fazem sentido?
- [ ] Link do Lucas no footer está funcionando? (NÃO REMOVER!)

## 🚀 Pré-Deploy

- [ ] `npm run build` executado sem erros
- [ ] Testar versão de produção localmente (`npm start`)
- [ ] Verificar responsividade (mobile, tablet, desktop)
- [ ] Testar em diferentes navegadores (Chrome, Firefox, Safari, Edge)
- [ ] Verificar performance (Lighthouse)
- [ ] Verificar acessibilidade (Lighthouse)

## 🌐 Deploy Vercel

- [ ] Conta Vercel criada
- [ ] Repositório GitHub criado e código enviado
- [ ] Projeto importado no Vercel
- [ ] Build bem-sucedido
- [ ] Preview funcionando
- [ ] Deploy em produção feito

## 🔗 Pós-Deploy

- [ ] Domínio personalizado configurado (ex: esteticaavancada.com.br)
- [ ] HTTPS funcionando (automático no Vercel)
- [ ] Site acessível pelo domínio
- [ ] Google Search Console configurado
- [ ] Sitemap enviado ao Google (`/sitemap.xml`)
- [ ] Google Analytics adicionado (opcional)
- [ ] Google Tag Manager (opcional)

## ✅ Verificação Final

- [ ] Todos os textos estão em português correto
- [ ] Não há erros de digitação
- [ ] Não há marcações "(DEMO)" visíveis
- [ ] Todas as imagens carregam corretamente
- [ ] WhatsApp abre com mensagem correta
- [ ] Formulário de contato funciona
- [ ] Navegação está intuitiva
- [ ] Design está profissional
- [ ] Site carrega rápido (< 3s)
- [ ] Mobile está perfeito

## 🎉 Pronto para Produção!

Se todos os itens acima estão marcados, seu site está pronto!

**Última verificação**: Peça para 2-3 pessoas testarem o site e darem feedback antes do lançamento oficial.

---

**Dúvidas?** Entre em contato:
Lucas Antunes Ferreira - WhatsApp: +55 21 99680-5944
