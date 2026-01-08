"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { allTreatments, objectives } from "@/lib/content";
import { TreatmentCard } from "@/components/treatment-card";
import { SimpleFilter } from "@/components/simple-filter";
import { CTASection } from "@/components/cta-section";

export default function TratamentosPage() {
  const [activeFilter, setActiveFilter] = useState("todos");

  const filteredTreatments =
    activeFilter === "todos"
      ? allTreatments
      : allTreatments.filter((treatment) =>
          treatment.objectives.includes(activeFilter)
        );

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nossos Tratamentos
          </h1>
          <p className="text-lg text-gray-600">
            Encontre o tratamento ideal para seus objetivos. Use os filtros
            abaixo para facilitar sua busca.
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SimpleFilter
            options={objectives}
            onFilterChange={setActiveFilter}
            defaultFilter="todos"
          />

          {/* Contador de resultados */}
          <p className="text-center text-gray-600 mb-8">
            {filteredTreatments.length}{" "}
            {filteredTreatments.length === 1
              ? "tratamento encontrado"
              : "tratamentos encontrados"}
          </p>

          {/* Grid de Tratamentos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTreatments.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} />
            ))}
          </div>

          {filteredTreatments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                Nenhum tratamento encontrado para este filtro.
              </p>
              <button
                onClick={() => setActiveFilter("todos")}
                className="mt-4 text-amber-600 hover:text-amber-700 font-semibold"
              >
                Ver todos os tratamentos
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Categorias Descritivas */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Tratamentos Faciais
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Procedimentos especializados para cuidar da pele do rosto,
                incluindo limpeza profunda, peelings, microagulhamento e
                hidratação. Cada tratamento é personalizado de acordo com seu
                tipo de pele e necessidades.
              </p>
              <p className="text-sm text-gray-500">
                Indicado para: renovação celular, uniformização do tom, textura,
                hidratação profunda e estímulo de colágeno.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Tratamentos Corporais
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Técnicas avançadas para cuidar do corpo, como drenagem
                linfática, radiofrequência e massagem modeladora. Todos os
                procedimentos são realizados com equipamentos modernos e
                profissionais qualificados.
              </p>
              <p className="text-sm text-gray-500">
                Indicado para: redução de medidas, firmeza da pele, redução de
                inchaço e definição de contorno corporal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Informações Importantes */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-r-lg">
            <h3 className="font-bold text-gray-900 mb-2">
              Antes de agendar seu tratamento
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li>
                ✓ Todos os tratamentos começam com uma avaliação gratuita e sem
                compromisso
              </li>
              <li>
                ✓ A quantidade de sessões varia de acordo com cada pessoa e
                objetivo
              </li>
              <li>
                ✓ Informamos contraindicações e cuidados necessários durante a
                avaliação
              </li>
              <li>
                ✓ Utilizamos apenas produtos de qualidade e equipamentos com
                aprovação da ANVISA
              </li>
              <li>
                ✓ Cancelamentos devem ser feitos com 24h de antecedência
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ainda com dúvidas?"
        description="Agende uma avaliação gratuita e tire todas as suas dúvidas com nossa equipe especializada."
      />
    </>
  );
}
