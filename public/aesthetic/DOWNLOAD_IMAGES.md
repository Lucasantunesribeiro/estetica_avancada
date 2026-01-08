# Imagens para Download - Estética Avançada

## OBRIGATÓRIO: Baixe estas imagens antes de usar o site

Todas as imagens devem ser salvas em `/public/aesthetic/` com os nomes exatos abaixo.

### Links Unsplash/Pexels (Alta Qualidade, Gratuitas)

**Hero (Principal)**
- `hero.jpg` - https://unsplash.com/photos/woman-lying-with-face-mask-pTrhfmj2jDA
  (Mulher em tratamento facial, ambiente clean e profissional)

**Clínica/Ambiente (clinic-1 a clinic-6)**
- `clinic-1.jpg` - https://unsplash.com/photos/woman-lying-on-white-textile-7tXA8xwe4W4
  (Limpeza de pele)
- `clinic-2.jpg` - https://unsplash.com/photos/woman-getting-a-facial-treatment-8YG31Xn4dSw
  (Peeling/tratamento facial)
- `clinic-3.jpg` - https://unsplash.com/photos/topless-woman-with-white-face-mask-koE0tY88R1E
  (Microagulhamento/skincare)
- `clinic-4.jpg` - https://unsplash.com/photos/woman-in-white-tank-top-4W5WWKaxsKA
  (Hidratação facial)
- `clinic-5.jpg` - https://unsplash.com/photos/woman-in-black-brassiere-lying-on-bed-rChFUMwAe7E
  (Drenagem linfática)
- `clinic-6.jpg` - https://unsplash.com/photos/woman-sitting-on-chair-while-having-a-foot-massage-Xaanw0s0pMk
  (Massagem/tratamento corporal)

**Tecnologias (tech-1 a tech-4)**
- `tech-1.jpg` - https://unsplash.com/photos/white-and-black-electronic-device-5DFxxnrGAj4
  (Equipamento estético)
- `tech-2.jpg` - https://unsplash.com/photos/person-holding-black-and-silver-pen-MLvY9cUwLK4
  (Radiofrequência/equipamento)
- `tech-3.jpg` - https://unsplash.com/photos/white-and-brown-plastic-containers-nZWdIM1w0o0
  (Produtos/equipamentos)
- `tech-4.jpg` - https://unsplash.com/photos/person-holding-silver-and-white-pen-qDG7XKJLKbs
  (LED terapia/equipamento moderno)

**Resultados/Galeria (results-1 a results-6) - OPCIONAL**
- `results-1.jpg` - https://unsplash.com/photos/woman-in-gray-tank-top-ePaCo8DxlKY
- `results-2.jpg` - https://unsplash.com/photos/woman-in-black-tank-top-and-black-pants-sitting-on-red-and-black-metal-frame-FY_P8mEMaeI
- `results-3.jpg` - https://unsplash.com/photos/woman-in-white-tank-top-and-blue-denim-shorts-sitting-on-bed-sVPYVz0K6vY
- `results-4.jpg` - https://unsplash.com/photos/woman-in-black-sports-bra-and-black-pants-sitting-on-floor-N0g-deioHO4
- `results-5.jpg` - https://unsplash.com/photos/topless-woman-with-black-hair-ErJarbJ02Lk
- `results-6.jpg` - https://unsplash.com/photos/woman-in-white-tank-top-holding-clear-drinking-glass-hn9jbjFbKGk

## Como Baixar

1. Clique em cada link
2. No Unsplash: clique no botão de download
3. Renomeie o arquivo para o nome exato (ex: `hero.jpg`)
4. Salve em `/public/aesthetic/`

## Alternativa: Usar placeholder temporário

Se quiser testar sem baixar, pode usar esta imagem genérica temporária:
```bash
# Linux/Mac
for file in hero clinic-{1..6} tech-{1..4} results-{1..6}; do
  wget -O public/aesthetic/${file}.jpg https://placehold.co/1200x800/e5e7eb/1f2937?text=Estetica+Avancada
done

# Windows PowerShell
foreach($file in "hero","clinic-1","clinic-2","clinic-3","clinic-4","clinic-5","clinic-6","tech-1","tech-2","tech-3","tech-4","results-1","results-2","results-3","results-4","results-5","results-6") {
  Invoke-WebRequest -Uri "https://placehold.co/1200x800/e5e7eb/1f2937?text=Estetica+Avancada" -OutFile "public/aesthetic/$file.jpg"
}
```

## IMPORTANTE
- Use imagens de alta qualidade (mínimo 1200x800px)
- Todas devem ser .jpg para otimização
- Respeite os direitos autorais (Unsplash é gratuito para uso comercial)
