import { Card } from "@/components/ui/card";

interface Act {
  number: number;
  title: string;
  description: string;
  focus: string;
  color: string;
  colorClass?: string;
}

const acts: Act[] = [
  {
    number: 1,
    title: "O Despertar e a Fuga da Concordância",
    description:
      "O jogador acorda sem memória em um mundo surreal. Os primeiros desafios focam em Morfologia e Concordância (nominal e verbal). O objetivo é escapar das páginas iniciais que estão em pura desordem.",
    focus: "Morfologia • Concordância Nominal • Concordância Verbal",
    color: "from-amber-600 to-amber-400",
  },
  {
    number: 2,
    title: "A Cidade da Sintaxe e os Hóspedes do Período Composto",
    description:
      "O jogador chega a uma cidade mais estruturada, porém opressiva. Os desafios envolvem a Sintaxe do Período Composto (coordenação e subordinação). Relações de poder complexas onde a forma como as orações se conectam altera drasticamente os resultados.",
    focus: "Período Composto • Coordenação • Subordinação • Semântica",
    color: "from-purple-600 to-purple-400",
  },
  {
    number: 3,
    title: "A Biblioteca do Silêncio e o Domínio da Pontuação",
    description:
      "O ato final se passa em uma biblioteca vasta e silenciosa. A Pontuação e a Semântica são as chaves. Uma vírgula no lugar errado pode mudar o sentido de um decreto. O jogador deve restaurar a 'Sintaxe Primordial' e escapar.",
    focus: "Pontuação • Semântica • Interpretação Textual • Resolução",
    color: "from-gold-600 to-gold-400",
    colorClass: "from-yellow-600 to-yellow-400",
  },
];

export default function NarrativeArcSection() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            O Arco Narrativo
          </h2>
          <div className="divider-line w-24 mx-auto mb-6" />
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A história é dividida em três atos, cada um focando em diferentes
            aspectos da gramática portuguesa.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {acts.map((act, index) => (
            <div key={index} className="relative">
              {/* Timeline connector */}
              {index < acts.length - 1 && (
                <div className="absolute left-8 top-24 w-1 h-12 bg-gradient-to-b from-accent-gold to-transparent" />
              )}

              {/* Act Card */}
              <Card className="p-8 bg-card border border-border hover-lift transition-all duration-300 relative z-10">
                <div className="flex gap-6">
                  {/* Number Circle */}
                  <div className="flex-shrink-0">
                    <div
                      className={`flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br ${act.color} shadow-lg`}
                    >
                      <span className="text-background font-display font-bold text-2xl">
                        {act.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-display text-2xl text-foreground mb-3">
                      {act.title}
                    </h3>
                    <p className="text-foreground/80 leading-relaxed mb-4">
                      {act.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {act.focus.split(" • ").map((topic, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-accent/10 text-accent-gold text-sm rounded-full font-mono"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
