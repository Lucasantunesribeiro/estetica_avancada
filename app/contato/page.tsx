"use client";

import { useState } from "react";
import { MapPin, Clock, Phone, Mail, Send } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `Olá! Meu nome é ${formData.name}.

${formData.subject ? `Assunto: ${formData.subject}\n` : ""}
${formData.message}

${formData.phone ? `Telefone para contato: ${formData.phone}` : ""}`;

    const whatsappLink = buildWhatsAppLink(BUSINESS.whatsapp, whatsappMessage);
    window.open(whatsappLink, "_blank");
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Entre em Contato
          </h1>
          <p className="text-lg text-gray-600">
            Estamos prontos para atender você. Escolha a forma de contato que
            preferir.
          </p>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulário */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Envie uma Mensagem
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Telefone (opcional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Assunto
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="Avaliação Gratuita">
                      Avaliação Gratuita
                    </option>
                    <option value="Dúvidas sobre Tratamentos">
                      Dúvidas sobre Tratamentos
                    </option>
                    <option value="Reagendamento">Reagendamento</option>
                    <option value="Informações sobre Preços">
                      Informações sobre Preços
                    </option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                    placeholder="Conte-nos como podemos ajudar..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Enviar via WhatsApp
                </button>

                <p className="text-sm text-gray-500 text-center">
                  Ao clicar, você será redirecionado para o WhatsApp com a
                  mensagem pronta
                </p>
              </form>
            </div>

            {/* Informações de Contato */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Informações de Contato
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Endereço
                    </h3>
                    <p className="text-gray-600">{BUSINESS.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Telefone
                    </h3>
                    <p className="text-gray-600">{BUSINESS.phone}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      WhatsApp disponível
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      E-mail
                    </h3>
                    <p className="text-gray-600">{BUSINESS.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Horário de Atendimento
                    </h3>
                    <div className="space-y-1 text-sm">
                      {BUSINESS.openingHours.map((schedule, index) => (
                        <div key={index} className="flex justify-between">
                          <span className="text-gray-700 font-medium">
                            {schedule.day}:
                          </span>
                          <span className="text-gray-600">
                            {schedule.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mapa (DEMO - iframe do Google Maps) */}
              <div className="mt-8">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Como Chegar
                </h3>
                <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center border border-gray-200">
                  <div className="text-center text-gray-500">
                    <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">
                      Mapa - Integrar Google Maps aqui
                    </p>
                    <p className="text-xs mt-1">
                      Lat: {BUSINESS.geo.latitude}, Lng:{" "}
                      {BUSINESS.geo.longitude}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  📍 Próximo à Av. Paulista • Fácil acesso via metrô
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Perguntas sobre Contato e Agendamento
          </h2>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">
                Quanto tempo demora para receber resposta?
              </h3>
              <p className="text-gray-600 text-sm">
                Respondemos em até 2 horas durante o horário comercial. Fora do
                expediente, retornamos no próximo dia útil.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">
                Posso agendar diretamente pelo WhatsApp?
              </h3>
              <p className="text-gray-600 text-sm">
                Sim! O WhatsApp é nossa principal forma de agendamento.
                Responderemos rapidamente com os horários disponíveis.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-2">
                Preciso pagar pela avaliação?
              </h3>
              <p className="text-gray-600 text-sm">
                Não! A avaliação é totalmente gratuita e sem compromisso. É uma
                conversa para entender suas necessidades e explicar os
                tratamentos.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
