import Link from "next/link";
import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Heart } from "lucide-react";
import { BUSINESS, SOCIAL } from "@/lib/constants";
import { getDeveloperLink } from "@/lib/whatsapp";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-foreground via-foreground/95 to-foreground/90 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Sobre */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-3xl font-light tracking-tight mb-2">
                {BUSINESS.name}
              </h3>
              <p className="text-xs uppercase tracking-wider text-white/60">
                {BUSINESS.slogan}
              </p>
            </div>
            <p className="text-white/80 leading-relaxed mb-8 text-lg font-light max-w-md">
              {BUSINESS.description}
            </p>
            <div className="flex gap-4">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 hover:bg-rose-dark rounded-full flex items-center justify-center transition-all hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 hover:bg-rose-dark rounded-full flex items-center justify-center transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-white font-medium text-lg mb-6 tracking-tight">
              Navegação
            </h3>
            <ul className="space-y-4 text-white/80">
              <li>
                <Link
                  href="/"
                  className="hover:text-rose transition-colors hover:translate-x-1 inline-block"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/tratamentos"
                  className="hover:text-rose transition-colors hover:translate-x-1 inline-block"
                >
                  Tratamentos
                </Link>
              </li>
              <li>
                <Link
                  href="/tecnologias"
                  className="hover:text-rose transition-colors hover:translate-x-1 inline-block"
                >
                  Tecnologias
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="hover:text-rose transition-colors hover:translate-x-1 inline-block"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-white font-medium text-lg mb-6 tracking-tight">
              Fale Conosco
            </h3>
            <ul className="space-y-5 text-white/80 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-rose" />
                <span className="leading-relaxed">{BUSINESS.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-rose" />
                <span>{BUSINESS.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-rose" />
                <span>{BUSINESS.email}</span>
              </li>
            </ul>

            <div className="mt-8">
              <h4 className="text-white font-medium mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-rose" />
                Horários
              </h4>
              <ul className="space-y-2 text-sm text-white/70">
                {BUSINESS.openingHours.map((schedule, index) => (
                  <li key={index} className="flex justify-between gap-4">
                    <span className="font-medium text-white/80">{schedule.day}</span>
                    <span>{schedule.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-12" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/60">
          <div className="text-center md:text-left">
            <p className="mb-2">
              © {currentYear} {BUSINESS.name}. Todos os direitos reservados.
            </p>
            <p className="flex items-center justify-center md:justify-start gap-1">
              Desenvolvido com <Heart className="w-3 h-3 text-rose fill-rose" /> por{" "}
              <a
                href={getDeveloperLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose hover:text-rose-dark transition-colors font-medium"
              >
                Lucas Antunes Ferreira
              </a>
            </p>
          </div>

          <a
            href={getDeveloperLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white/10 hover:bg-rose-dark rounded-full transition-all text-white font-medium hover:scale-105"
          >
            Quero um site assim
          </a>
        </div>
      </div>
    </footer>
  );
}
