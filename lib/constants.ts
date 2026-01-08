// Configurações do negócio (DEMO)
export const BUSINESS = {
  name: "Estética Avançada",
  slogan: "Cuidado Profissional com a Sua Beleza",
  description: "Centro de estética com tecnologias avançadas para tratamentos faciais e corporais",
  whatsapp: "5511999999999", // DEMO - Substituir pelo número real
  email: "contato@esteticaavancada.com.br", // DEMO
  phone: "(11) 99999-9999", // DEMO

  // Endereço DEMO
  address: {
    street: "Rua das Flores",
    number: "123",
    complement: "Sala 45",
    neighborhood: "Jardim Paulista",
    city: "São Paulo",
    state: "SP",
    zipCode: "01234-567",
    full: "Rua das Flores, 123 - Sala 45, Jardim Paulista, São Paulo - SP, 01234-567"
  },

  // Horários DEMO
  openingHours: [
    { day: "Segunda a Sexta", hours: "09:00 - 19:00" },
    { day: "Sábado", hours: "09:00 - 14:00" },
    { day: "Domingo", hours: "Fechado" }
  ],

  // Schema.org OpeningHoursSpecification
  structuredHours: [
    "Mo-Fr 09:00-19:00",
    "Sa 09:00-14:00"
  ],

  // Coordenadas DEMO (Av. Paulista)
  geo: {
    latitude: "-23.561684",
    longitude: "-46.655981"
  }
};

// WhatsApp do Lucas para "Quero um site igual"
export const LUCAS_WHATSAPP = "5521996805944";

// URLs de redes sociais (DEMO)
export const SOCIAL = {
  instagram: "https://instagram.com/esteticaavancada",
  facebook: "https://facebook.com/esteticaavancada",
  youtube: "https://youtube.com/@esteticaavancada"
};

// Configurações de SEO
export const SEO = {
  siteUrl: "https://esteticaavancada.com.br", // DEMO
  siteName: "Estética Avançada",
  locale: "pt_BR"
};
