import Image from "next/image";
import Link from "next/link";
import { Calendar, Star, ChevronRight, Award, Heart, Shield, Check } from "lucide-react";
import { getBookingLink } from "@/lib/whatsapp";
import { BUSINESS } from "@/lib/constants";
import {
  facialTreatments,
  bodyTreatments,
  technologies,
  testimonials,
  faqs,
} from "@/lib/content";
import { TreatmentCard } from "@/components/treatment-card";
import { TechCard } from "@/components/tech-card";
import { FAQAccordion } from "@/components/faq-accordion";
import { CTASection } from "@/components/cta-section";
import { SchemaOrg } from "@/components/schema-org";
import {
  getBusinessSchema,
  getLocalBusinessSchema,
  getWebsiteSchema,
} from "@/lib/schema";

export default function Home() {
  const schemas = [
    getBusinessSchema(),
    getLocalBusinessSchema(),
    getWebsiteSchema(),
  ];

  return (
    <>
      <SchemaOrg schema={schemas} />

      {/* Hero Section - Redesigned */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/aesthetic/hero.jpg"
            alt="Estética Avançada - Ambiente Premium"
            fill
            priority
            className="object-cover"
            sizes="100vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-2xl">
            <p className="section-kicker text-rose-200 mb-6">
              ESTÉTICA AVANÇADA
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-8 leading-tight tracking-tight">
              Cuidados que<br />
              <span className="font-normal">Transformam</span><br />
              <span className="font-medium text-rose">Sua Pele</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-12 leading-relaxed font-light">
              Tratamentos faciais e corporais com equipamentos modernos e profissionais experientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={getBookingLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-lg"
              >
                <Calendar className="w-5 h-5" />
                Agendar Avaliação Gratuita
              </a>
              <a
                href="#tratamentos"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium px-8 py-4 rounded-full transition-all border border-white/30"
              >
                Conhecer Tratamentos
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-rose" />
                <span>Profissionais certificados</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-rose" />
                <span>Equipamentos aprovados</span>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[5]" />
      </section>

      {/* Por que nos escolher */}
      <section className="section bg-gradient-to-b from-background to-nude/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-kicker mb-4">O QUE OFERECEMOS</p>
            <h2 className="section-title mb-6">
              Cuidado completo com você
            </h2>
            <p className="section-subtitle">
              Combinamos experiência profissional com equipamentos de qualidade para resultados consistentes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-rose/20 mb-6">
                <Award className="w-10 h-10 text-rose-dark" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-3">
                Equipe Experiente
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Profissionais certificados que participam regularmente de cursos de atualização e capacitação.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-rose/20 mb-6">
                <Shield className="w-10 h-10 text-rose-dark" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-3">
                Equipamentos Aprovados
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Todas as tecnologias utilizadas possuem registro na ANVISA e manutenção em dia.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-rose/20 mb-6">
                <Heart className="w-10 h-10 text-rose-dark" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-3">
                Protocolos Individuais
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Avaliação criteriosa para definir o tratamento mais adequado ao seu tipo de pele.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-rose/20 mb-6">
                <Calendar className="w-10 h-10 text-rose-dark" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-3">
                Horários Flexíveis
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Funcionamos de segunda a sábado com horários que se adaptam à sua rotina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria Ambiente */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-kicker mb-4">NOSSO ESPAÇO</p>
            <h2 className="section-title mb-6">
              Conheça nossa clínica
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { src: "/aesthetic/clinic-1.jpg", alt: "Sala de tratamento" },
              { src: "/aesthetic/clinic-2.jpg", alt: "Equipamentos modernos" },
              { src: "/aesthetic/clinic-3.jpg", alt: "Recepção" },
              { src: "/aesthetic/clinic-4.jpg", alt: "Ambiente relaxante" },
              { src: "/aesthetic/clinic-5.jpg", alt: "Área de tratamentos" },
              { src: "/aesthetic/clinic-6.jpg", alt: "Espaço premium" },
            ].map((item, index) => (
              <div key={index} className="relative h-80 rounded-2xl overflow-hidden group">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tratamentos Faciais */}
      <section id="tratamentos" className="section bg-gradient-to-b from-white to-nude/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-kicker mb-4">FACIAL</p>
            <h2 className="section-title mb-6">
              Tratamentos para o rosto
            </h2>
            <p className="section-subtitle">
              Cuidados específicos para cada tipo de pele e necessidade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {facialTreatments.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/tratamentos"
              className="inline-flex items-center gap-2 text-rose-dark hover:text-rose-dark/80 font-semibold text-lg transition-colors group"
            >
              Ver todos os tratamentos faciais
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tratamentos Corporais */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-kicker mb-4">CORPORAL</p>
            <h2 className="section-title mb-6">
              Tratamentos para o corpo
            </h2>
            <p className="section-subtitle">
              Massagens e procedimentos para bem-estar e modelagem
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {bodyTreatments.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/tratamentos"
              className="inline-flex items-center gap-2 text-rose-dark hover:text-rose-dark/80 font-semibold text-lg transition-colors group"
            >
              Ver todos os tratamentos corporais
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tecnologias */}
      <section className="section bg-gradient-to-b from-white to-rose/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-kicker mb-4">EQUIPAMENTOS</p>
            <h2 className="section-title mb-6">
              Tecnologias que utilizamos
            </h2>
            <p className="section-subtitle">
              Aparelhos modernos operados por profissionais treinados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {technologies.slice(0, 4).map((tech) => (
              <TechCard key={tech.id} tech={tech} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/tecnologias"
              className="inline-flex items-center gap-2 text-rose-dark hover:text-rose-dark/80 font-semibold text-lg transition-colors group"
            >
              Conheça todas as tecnologias
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-kicker mb-4">DEPOIMENTOS</p>
            <h2 className="section-title mb-6">
              Quem já conhece
            </h2>
            <p className="section-subtitle">
              Opiniões de clientes que frequentam nossa clínica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="surface p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-rose-dark text-rose-dark"
                    />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed text-lg">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {testimonial.treatment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-gradient-to-b from-white to-nude/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-kicker mb-4">DÚVIDAS</p>
            <h2 className="section-title mb-6">
              Perguntas comuns
            </h2>
            <p className="section-subtitle">
              Respostas para as questões mais frequentes sobre os tratamentos
            </p>
          </div>

          <FAQAccordion faqs={faqs.slice(0, 8)} />

          <div className="text-center mt-12">
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 text-rose-dark hover:text-rose-dark/80 font-semibold text-lg transition-colors group"
            >
              Tem mais dúvidas? Entre em contato
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <CTASection />
    </>
  );
}
