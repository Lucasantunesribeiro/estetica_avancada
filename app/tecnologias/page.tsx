import { technologies } from "@/lib/content";
import { TechCard } from "@/components/tech-card";
import { CTASection } from "@/components/cta-section";
import { ShieldCheck, Award, Heart } from "lucide-react";

export default function TecnologiasPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tecnologias Avançadas
          </h1>
          <p className="text-lg text-gray-600">
            Equipamentos modernos utilizados com responsabilidade técnica e
            conhecimento profissional para sua segurança e bem-estar.
          </p>
        </div>
      </section>

      {/* Princípios */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <ShieldCheck className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Segurança em Primeiro Lugar
              </h3>
              <p className="text-gray-600">
                Todos os equipamentos possuem aprovação da ANVISA e são
                operados por profissionais qualificados.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Award className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Atualização Constante
              </h3>
              <p className="text-gray-600">
                Investimos em equipamentos modernos e capacitação da equipe
                para oferecer o melhor.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                <Heart className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Cuidado Personalizado
              </h3>
              <p className="text-gray-600">
                Cada tratamento é adaptado às suas necessidades após avaliação
                criteriosa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grid de Tecnologias */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossas Tecnologias
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conheça as tecnologias que utilizamos e entenda como cada uma
              funciona
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologies.map((tech) => (
              <TechCard key={tech.id} tech={tech} />
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Importante */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 border-l-4 border-gray-400 p-6 rounded-r-lg">
            <h3 className="font-bold text-gray-900 mb-3">
              Informações Importantes
            </h3>
            <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
              <p>
                <strong>Não prometemos milagres.</strong> Todas as tecnologias
                aqui descritas são ferramentas que, quando utilizadas
                corretamente e em conjunto com hábitos saudáveis, podem
                contribuir para a melhora da aparência e bem-estar.
              </p>
              <p>
                <strong>Resultados variam.</strong> Cada pessoa responde de
                forma diferente aos tratamentos. Fatores como idade, tipo de
                pele, estilo de vida e constância influenciam diretamente nos
                resultados.
              </p>
              <p>
                <strong>Avaliação obrigatória.</strong> Antes de qualquer
                procedimento, realizamos uma avaliação gratuita para identificar
                contraindicações e definir expectativas realistas.
              </p>
              <p>
                <strong>Não substituem tratamento médico.</strong> Em casos de
                condições médicas específicas, é fundamental consultar um
                médico antes de iniciar tratamentos estéticos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona o Processo */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Como Funciona o Processo
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Avaliação Gratuita
                </h3>
                <p className="text-gray-600">
                  Conversamos sobre seus objetivos, analisamos sua pele/corpo,
                  verificamos contraindicações e explicamos qual tecnologia é
                  mais adequada para você.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Plano Personalizado
                </h3>
                <p className="text-gray-600">
                  Montamos um protocolo baseado na sua necessidade, incluindo
                  número estimado de sessões (DEMO) e orientações de preparo e
                  pós-tratamento.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Acompanhamento Contínuo
                </h3>
                <p className="text-gray-600">
                  Durante o tratamento, avaliamos a evolução e fazemos ajustes
                  se necessário. Sua segurança e satisfação são prioridade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Quer saber qual tecnologia é ideal para você?"
        description="Agende uma avaliação gratuita e receba orientação profissional sem compromisso."
      />
    </>
  );
}
