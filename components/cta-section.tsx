import { getBookingLink } from "@/lib/whatsapp";
import { Calendar, MessageCircle } from "lucide-react";

interface CTASectionProps {
  title?: string;
  description?: string;
  variant?: "primary" | "secondary";
}

export function CTASection({
  title = "Pronta para se cuidar?",
  description = "Agende sua avaliação gratuita e descubra o melhor tratamento para você.",
  variant = "primary",
}: CTASectionProps) {
  const isPrimary = variant === "primary";

  return (
    <section
      className={`section relative overflow-hidden ${
        isPrimary
          ? "bg-gradient-to-br from-rose/20 via-rose/10 to-nude/30"
          : "bg-gradient-to-br from-nude/20 to-background"
      }`}
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-dark/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6 leading-tight tracking-tight">
            {title}
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href={getBookingLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg shadow-xl hover:shadow-2xl w-full sm:w-auto"
            >
              <Calendar className="w-5 h-5" />
              Agendar Avaliação Gratuita
            </a>

            <a
              href={getBookingLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-lg w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" />
              Tirar Dúvidas
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-rose-dark rounded-full" />
              <span>Resposta em até 2 horas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-rose-dark rounded-full" />
              <span>Sem compromisso</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-rose-dark rounded-full" />
              <span>Atendimento personalizado</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
