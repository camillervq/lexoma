import { Card } from "@/components/ui/card";
import { BookOpen, Zap, Users, Sparkles } from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const features: Feature[] = [
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: "Narrativa Envolvente",
    description:
      "Uma história canônica que evolui conforme você aprende, com referências a jogos, animes e literatura.",
    color: "glow-gold",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Gamificação Profunda",
    description:
      "Erros geram consequências na história. Cada escolha importa e altera o mundo ao seu redor.",
    color: "glow-purple",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Pedagogia Científica",
    description:
      "Baseado em Krashen, Gagné e metodologias modernas de ensino de linguagem.",
    color: "glow-gold",
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Múltiplos Formatos",
    description:
      "Quiz, vídeo-chamada, histórias interativas e desafios que se adaptam ao seu nível.",
    color: "glow-purple",
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-background">
      <div className="container max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            O que torna o Lexicoma diferente
          </h2>
          <div className="divider-line w-24 mx-auto mb-6" />
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Uma abordagem revolucionária ao aprendizado de gramática que combina
            narrativa imersiva com pedagogia científica.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`p-8 bg-card border border-border hover-lift transition-all duration-300 ${feature.color}`}
            >
              <div className="flex items-start gap-4">
                <div className="text-accent-gold mt-1">{feature.icon}</div>
                <div>
                  <h3 className="font-display text-xl text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
