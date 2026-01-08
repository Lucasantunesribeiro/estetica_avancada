import Image from "next/image";
import Link from "next/link";
import { Treatment } from "@/lib/content";
import { getBookingLink } from "@/lib/whatsapp";
import { Clock, Target } from "lucide-react";

interface TreatmentCardProps {
  treatment: Treatment;
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={treatment.image}
          alt={treatment.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          {treatment.name}
        </h3>

        <p className="text-sm text-gray-600 mb-4">
          {treatment.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-start gap-2">
            <Target className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-gray-700">{treatment.forWhom}</p>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <p className="text-sm text-gray-700">{treatment.duration}</p>
          </div>
        </div>

        <a
          href={getBookingLink(treatment.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          Agendar Avaliação
        </a>
      </div>
    </div>
  );
}
