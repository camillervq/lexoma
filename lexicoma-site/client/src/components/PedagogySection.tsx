import { Card } from "@/components/ui/card";

interface PedagogyItem {
  theory: string;
  application: string;
}

const pedagogyItems: PedagogyItem[] = [
  {
    theory: "Hipóteses de Stephen Krashen",
    application:
      "O mundo do jogo funciona como um grande input compreensível. A história, diálogos e desafios apresentam novas estruturas gramaticais de forma natural e contextualizada.",
  },
  {
    theory: "Eventos de Instrução de Robert Gagné",
    application:
      "Cada capítulo segue os nove eventos de instrução: ganhar atenção, informar objetivo, estimular conhecimento prévio, apresentar estímulo, fornecer orientação, elicitar performance, fornecer feedback, avaliar desempenho e aumentar retenção.",
  },
  {
    theory: "Gamificação Estratégica",
    application:
      "Pontos de experiência, desbloqueio de capítulos, itens colecionáveis e um sistema de 'Consequência Narrativa' em vez de 'Game Over'. O erro não interrompe, mas cria desvios interessantes na história.",
  },
  {
    theory: "Aprendizado Baseado em Narrativa",
    application:
      "A história canônica serve como motor de engajamento, enquanto as mecânicas de jogo reforçam o aprendizado de forma prática e contextualizada.",
  },
];

export default function PedagogySection() {
  return (
    <section className="py-20 md:py-32 bg-card">
      <div className="container max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Fundamentação Pedagógica
          </h2>
          <div className="divider-line w-24 mx-auto mb-6" />
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Lexicoma é construído sobre uma base sólida de teorias educacionais
            comprovadas e metodologias modernas de ensino de linguagem.
          </p>
        </div>

        {/* Pedagogy Items */}
        <div className="space-y-6">
          {pedagogyItems.map((item, index) => (
            <Card
              key={index}
              className="p-8 bg-background border border-border hover-lift transition-all duration-300"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <span className="text-accent-gold font-display font-bold text-lg">
                      {index + 1}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl text-accent-gold mb-2">
                    {item.theory}
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {item.application}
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
