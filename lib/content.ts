// Tipos
export interface Treatment {
  id: string;
  name: string;
  category: "facial" | "corporal";
  objectives: string[];
  forWhom: string;
  duration: string; // DEMO
  description: string;
  image: string;
}

export interface Technology {
  id: string;
  name: string;
  whatIs: string;
  purpose: string;
  forWhom: string;
  observations: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  treatment: string;
  text: string;
  rating: 5;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "geral" | "preparo" | "contraindicacoes" | "politicas";
}

// Tratamentos Faciais
export const facialTreatments: Treatment[] = [
  {
    id: "limpeza-profunda",
    name: "Limpeza de Pele Profunda",
    category: "facial",
    objectives: ["pele", "textura"],
    forWhom: "Para quem busca remoção de impurezas e renovação celular",
    duration: "60-90 min",
    description: "Tratamento completo que remove cravos, oleosidade e células mortas, promovendo uma pele mais limpa e saudável.",
    image: "/aesthetic/treatment-facial-1.jpg"
  },
  {
    id: "peeling-quimico",
    name: "Peeling Químico",
    category: "facial",
    objectives: ["manchas", "textura"],
    forWhom: "Para quem deseja uniformizar o tom e melhorar a textura da pele",
    duration: "45-60 min",
    description: "Renovação da pele através de ácidos controlados, auxiliando na redução de manchas e linhas finas.",
    image: "/aesthetic/treatment-facial-2.jpg"
  },
  {
    id: "microagulhamento",
    name: "Microagulhamento",
    category: "facial",
    objectives: ["textura", "manchas"],
    forWhom: "Para estímulo de colágeno e melhora da textura",
    duration: "60 min",
    description: "Técnica que promove microlesões controladas para estimular a produção natural de colágeno.",
    image: "/aesthetic/treatment-facial-3.jpg"
  },
  {
    id: "hidratacao-facial",
    name: "Hidratação Facial Profunda",
    category: "facial",
    objectives: ["pele"],
    forWhom: "Para peles desidratadas ou sensibilizadas",
    duration: "45 min",
    description: "Reposição intensa de água e nutrientes para restaurar a vitalidade da pele.",
    image: "/aesthetic/treatment-facial-4.jpg"
  }
];

// Tratamentos Corporais
export const bodyTreatments: Treatment[] = [
  {
    id: "drenagem-linfatica",
    name: "Drenagem Linfática Manual",
    category: "corporal",
    objectives: ["contorno"],
    forWhom: "Para redução de inchaço e retenção de líquidos",
    duration: "60 min",
    description: "Massagem especializada que estimula o sistema linfático, auxiliando na eliminação de toxinas.",
    image: "/aesthetic/treatment-body-1.jpg"
  },
  {
    id: "radiofrequencia-corporal",
    name: "Radiofrequência Corporal",
    category: "corporal",
    objectives: ["contorno"],
    forWhom: "Para firmeza e redução de medidas",
    duration: "45-60 min",
    description: "Tecnologia que aquece as camadas profundas da pele, estimulando colágeno e elastina.",
    image: "/aesthetic/treatment-body-2.jpg"
  },
  {
    id: "massagem-modeladora",
    name: "Massagem Modeladora",
    category: "corporal",
    objectives: ["contorno"],
    forWhom: "Para definição de contorno corporal",
    duration: "60 min",
    description: "Técnica que combina manobras intensas para modelar o corpo e ativar a circulação.",
    image: "/aesthetic/treatment-body-3.jpg"
  }
];

export const allTreatments = [...facialTreatments, ...bodyTreatments];

// Tecnologias
export const technologies: Technology[] = [
  {
    id: "radiofrequencia",
    name: "Radiofrequência",
    whatIs: "Tecnologia que utiliza ondas eletromagnéticas para aquecer camadas profundas da pele",
    purpose: "Estimular a produção de colágeno e elastina, promovendo firmeza",
    forWhom: "Indicada para quem busca melhora na flacidez facial ou corporal",
    observations: "Pode causar leve vermelhidão temporária. Número de sessões varia conforme avaliação individual.",
    image: "/aesthetic/tech-2.jpg"
  },
  {
    id: "ultrassom-microfoacao",
    name: "Ultrassom Microfocado",
    whatIs: "Energia ultrassônica focada que atinge camadas específicas da pele",
    purpose: "Promover lifting não invasivo através de pontos de coagulação térmica",
    forWhom: "Para quem busca efeito lifting sem procedimentos cirúrgicos",
    observations: "Resultados progressivos ao longo de 2-3 meses. Requer avaliação prévia.",
    image: "/aesthetic/tech-3.jpg"
  },
  {
    id: "led-terapia",
    name: "LED Terapia",
    whatIs: "Aplicação de luzes LED em diferentes comprimentos de onda",
    purpose: "Auxiliar em processos cicatriciais, redução de vermelhidão e estímulo celular",
    forWhom: "Complementar a outros tratamentos ou para acalmar a pele",
    observations: "Tratamento não invasivo e indolor. Requer múltiplas sessões.",
    image: "/aesthetic/tech-4.jpg"
  },
  {
    id: "criolipolise",
    name: "Criolipólise",
    whatIs: "Tecnologia de resfriamento controlado de células de gordura",
    purpose: "Reduzir gordura localizada através de cristalização controlada",
    forWhom: "Para áreas específicas de gordura resistente a dieta e exercício",
    observations: "Não substitui hábitos saudáveis. Resultado gradual em 60-90 dias. Avaliação médica obrigatória.",
    image: "/aesthetic/results-1.jpg"
  }
];

// Depoimentos
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Mariana S.",
    treatment: "Limpeza de Pele",
    text: "Atendimento cuidadoso e ambiente limpo. Depois da primeira sessão já notei diferença na textura da pele.",
    rating: 5
  },
  {
    id: "2",
    name: "Juliana R.",
    treatment: "Radiofrequência",
    text: "Faço tratamento há 3 meses. A profissional explica tudo antes de começar e os resultados aparecem aos poucos.",
    rating: 5
  },
  {
    id: "3",
    name: "Fernanda M.",
    treatment: "Drenagem Linfática",
    text: "Lugar calmo e massagem bem feita. Sempre saio de lá me sentindo menos inchada.",
    rating: 5
  },
  {
    id: "4",
    name: "Patricia L.",
    treatment: "Microagulhamento",
    text: "Fiz para tratar cicatrizes de acne. Material descartável, tudo higienizado. Voltaria sim.",
    rating: 5
  }
];

// FAQ
export const faqs: FAQ[] = [
  // Geral
  {
    id: "avaliacao",
    question: "Como funciona a avaliação gratuita?",
    answer: "É uma conversa inicial onde olhamos sua pele, perguntamos sobre seu histórico e explicamos quais tratamentos fazem sentido. Falamos sobre número de sessões e respondemos suas dúvidas. Não tem compromisso nenhum.",
    category: "geral"
  },
  {
    id: "sessoes",
    question: "Quantas sessões são necessárias?",
    answer: "Depende do que você quer tratar. Tem gente que vê resultado já na primeira sessão, outros casos precisam de mais. Na avaliação a gente fala quantas sessões costumam ser necessárias pro seu caso.",
    category: "geral"
  },
  {
    id: "duracao",
    question: "Quanto tempo dura cada sessão?",
    answer: "Entre 45 e 90 minutos, depende do procedimento. Quando você agendar a gente avisa certinho quanto tempo vai levar.",
    category: "geral"
  },

  // Preparo e Pós
  {
    id: "preparo",
    question: "Preciso me preparar antes do tratamento?",
    answer: "Depende. Para tratamento facial, por exemplo, é bom vir sem maquiagem. Para corporal, estar bem hidratada ajuda. A gente manda as orientações pelo WhatsApp depois que você agendar.",
    category: "preparo"
  },
  {
    id: "pos-tratamento",
    question: "Posso voltar às atividades normais depois?",
    answer: "A maioria dos tratamentos permite retorno imediato às atividades. Alguns (como peelings) podem exigir cuidados com sol e uso de protetor solar. Orientamos caso a caso.",
    category: "preparo"
  },

  // Contraindicações
  {
    id: "contraindicacoes",
    question: "Existem contraindicações?",
    answer: "Sim. Grávidas, quem está amamentando, tem marcapasso ou infecção na pele não pode fazer alguns procedimentos. Por isso é importante avisar qualquer condição na avaliação. Alguns casos pedem liberação médica antes.",
    category: "contraindicacoes"
  },
  {
    id: "sensibilidade",
    question: "Tenho pele sensível, posso fazer tratamentos?",
    answer: "Sim! Na avaliação, identificamos produtos e técnicas adequadas para peles sensíveis. Fazemos teste de sensibilidade quando necessário.",
    category: "contraindicacoes"
  },

  // Políticas
  {
    id: "reagendamento",
    question: "Qual a política de cancelamento?",
    answer: "Precisa avisar com pelo menos 24h de antecedência pelo WhatsApp. Se cancelar em cima da hora, pode ter taxa de remarcação.",
    category: "politicas"
  },
  {
    id: "pagamento",
    question: "Quais formas de pagamento aceitas?",
    answer: "Aceitamos dinheiro, PIX, cartão de débito e crédito (parcelamos em até 3x sem juros - DEMO). Pacotes podem ter condições especiais.",
    category: "politicas"
  }
];

// Galeria (apenas nomes de arquivo, imagens devem estar em /public/aesthetic/)
export const gallery = [
  { id: "1", image: "/aesthetic/clinic-1.jpg", alt: "Ambiente clínica - sala de tratamento" },
  { id: "2", image: "/aesthetic/clinic-2.jpg", alt: "Equipamento de radiofrequência" },
  { id: "3", image: "/aesthetic/clinic-3.jpg", alt: "Sala de espera" },
  { id: "4", image: "/aesthetic/clinic-4.jpg", alt: "Recepção" },
  { id: "5", image: "/aesthetic/clinic-5.jpg", alt: "Tratamento facial" },
  { id: "6", image: "/aesthetic/clinic-6.jpg", alt: "Ambiente de atendimento" }
];

// Objetivos para filtro
export const objectives = [
  { id: "todos", label: "Todos os Tratamentos" },
  { id: "pele", label: "Saúde da Pele" },
  { id: "manchas", label: "Manchas" },
  { id: "textura", label: "Textura" },
  { id: "contorno", label: "Contorno Corporal" }
];
