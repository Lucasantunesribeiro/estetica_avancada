import { BUSINESS, LUCAS_WHATSAPP } from "./constants";

/**
 * Constrói link do WhatsApp com mensagem pré-formatada
 */
export function buildWhatsAppLink(
  phoneNumber: string,
  message: string
): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

/**
 * Link para agendar avaliação gratuita
 */
export function getBookingLink(treatmentName?: string): string {
  let message = "Olá! Gostaria de agendar uma avaliação gratuita.";

  if (treatmentName) {
    message = `Olá! Quero agendar avaliação gratuita para ${treatmentName}.\n\nMeu objetivo: ___\nTurno preferido: ___`;
  }

  return buildWhatsAppLink(BUSINESS.whatsapp, message);
}

/**
 * Link de contato geral
 */
export function getContactLink(subject?: string): string {
  const message = subject
    ? `Olá! Gostaria de informações sobre: ${subject}`
    : "Olá! Gostaria de mais informações.";

  return buildWhatsAppLink(BUSINESS.whatsapp, message);
}

/**
 * Link "Quero um site igual" para o Lucas
 */
export function getDeveloperLink(): string {
  const message = `Olá Lucas! Vi o site da Estética Avançada e quero um site profissional assim para meu negócio.`;
  return buildWhatsAppLink(LUCAS_WHATSAPP, message);
}
