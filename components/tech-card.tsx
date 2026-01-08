import Image from "next/image";
import { Technology } from "@/lib/content";
import { Lightbulb, Users, AlertCircle } from "lucide-react";

interface TechCardProps {
  tech: Technology;
}

export function TechCard({ tech }: TechCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="relative h-56">
        <Image
          src={tech.image}
          alt={tech.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          {tech.name}
        </h3>

        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              <h4 className="text-sm font-medium text-gray-900">O que é</h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {tech.whatIs}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-amber-600" />
              <h4 className="text-sm font-medium text-gray-900">Finalidade</h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {tech.purpose}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-amber-600" />
              <h4 className="text-sm font-medium text-gray-900">Para quem</h4>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              {tech.forWhom}
            </p>
          </div>

          <div className="pt-3 border-t border-gray-100">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-500 leading-relaxed">
                {tech.observations}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Target({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <circle cx="12" cy="12" r="10" strokeWidth={2} />
      <circle cx="12" cy="12" r="6" strokeWidth={2} />
      <circle cx="12" cy="12" r="2" strokeWidth={2} />
    </svg>
  );
}
