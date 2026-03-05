import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeatureSection from "@/components/FeatureSection";
import NarrativeSection from "@/components/NarrativeSection";
import PedagogySection from "@/components/PedagogySection";
import NarrativeArcSection from "@/components/NarrativeArcSection";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

const HERO_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663175634307/SyxsTW4SFzbiqfpXkv8gLh/lexicoma-hero-manuscript-4ZdegaaRt5rzAodkWxsaGB.webp";

const SERPENT_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663175634307/SyxsTW4SFzbiqfpXkv8gLh/lexicoma-serpent-guardian-UviuxPLTpPvPJqStXFpuFY.webp";

const GRAMMAR_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663175634307/SyxsTW4SFzbiqfpXkv8gLh/lexicoma-grammar-architecture-ThL6gGzMRDiVxBjJ8db9gR.webp";

const JOURNEY_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663175634307/SyxsTW4SFzbiqfpXkv8gLh/lexicoma-journey-silhouette-UZMAAKvcRSK7ohyM5f7WfR.webp";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      {/* Hero Section */}
      <section id="concept">
        <Hero
          title="Lexicoma"
          subtitle="O Manuscrito Infinito — Onde a gramática é poder, e cada palavra molda a realidade"
          backgroundImage={HERO_IMAGE}
          ctaText="Descobrir a Proposta"
          ctaLink="#features"
        />
      </section>

      {/* Features Section */}
      <FeatureSection />

      {/* Narrative Section - The Guardian */}
      <NarrativeSection
        title="A Serpente Guardiã"
        content={`No coração do Manuscrito Infinito existe uma entidade antiga e misteriosa: A Serpente. Ela é a personificação das regras do mundo, um guardião ambíguo que tanto ajuda quanto desafia. Suas escamas brilham com símbolos alquímicos, e seus olhos guardam séculos de conhecimento.

A Serpente não é apenas um guia—ela é um personagem complexo com seus próprios objetivos e desejos. Às vezes oferece dicas valiosas sobre as regras gramaticais que governam o mundo. Outras vezes, cria desafios aparentemente impossíveis. Seu objetivo final permanece misterioso: ela quer manter a ordem ou simplesmente se divertir com o caos?

Conforme você progride, você descobrirá que a Serpente também é prisioneira do Manuscrito, esperando há séculos por alguém que pudesse finalmente compreender a verdadeira natureza das palavras e da realidade.`}
        image={SERPENT_IMAGE}
        imageAlt="A Serpente Guardiã"
        imagePosition="right"
      />

      {/* Pedagogy Section */}
      <section id="pedagogy">
        <PedagogySection />
      </section>

      {/* Narrative Section - Grammar Architecture */}
      <NarrativeSection
        title="Arquitetura da Gramática"
        content={`No mundo de Lexicoma, a gramática não é apenas um conjunto de regras abstratas—é a própria estrutura que sustenta a realidade. As palavras têm peso físico. As concordâncias são pilares que sustentam pontes. A pontuação determina o fluxo do tempo.

Quando você comete um erro de concordância, uma ponte desaba. Quando você escolhe a conjugação errada, um personagem muda de personalidade. Quando você coloca uma vírgula no lugar errado, o sentido de um decreto se inverte e consequências inesperadas se desenrolam.

Este é o conceito central do Lexicoma: a gramática não é punição, mas ferramenta de poder. Cada regra que você domina é uma ferramenta que você ganha para moldar o mundo ao seu redor. Os erros não são fracassos—são consequências narrativas que criam oportunidades para aprender de forma mais profunda.`}
        image={GRAMMAR_IMAGE}
        imageAlt="Arquitetura da Gramática"
        imagePosition="left"
        backgroundColor="bg-card"
      />

      {/* Narrative Arc Section */}
      <NarrativeArcSection />

      {/* Journey Section */}
      <NarrativeSection
        title="A Jornada do Errante"
        content={`Você é o Errante—um indivíduo sem memória que acorda em um mundo que não compreende. Sua única certeza é que precisa escapar, que precisa descobrir quem você é e por que está preso neste Manuscrito Infinito.

Conforme você progride pelos três atos, você não apenas aprende gramática—você desvendar um mistério profundo. Fragmentos de sua memória retornam. Você descobre que sua identidade está fragmentada pelo próprio livro. Cada regra que você domina é uma peça do quebra-cabeça que reconstrói quem você realmente é.

A jornada é ao mesmo tempo um aprendizado de linguagem e uma busca existencial. No final, quando você restaurar a Sintaxe Primordial e escapar do Manuscrito, você não será apenas um falante mais competente de português—você será transformado.`}
        image={JOURNEY_IMAGE}
        imageAlt="A Jornada do Errante"
        imagePosition="right"
      />

      {/* Call to Action Section */}
      <section className="py-20 md:py-32 bg-card border-t border-border">
        <div className="container max-w-4xl text-center">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
            Pronto para Explorar o Manuscrito?
          </h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Lexicoma está em desenvolvimento. Se você é um educador, pesquisador
            ou entusiasta de educação inovadora, gostaríamos de ouvir sua opinião
            e feedback sobre este conceito.
          </p>
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg hover-lift"
          >
            <Mail className="mr-2 h-5 w-5" />
            Entre em Contato
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-background border-t border-border">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-display text-lg text-accent-gold mb-4">
                Lexicoma
              </h3>
              <p className="text-foreground/60 text-sm">
                O Manuscrito Infinito: Onde a gramática é poder.
              </p>
            </div>
            <div>
              <h4 className="font-display text-sm text-foreground mb-4">
                Navegação
              </h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li>
                  <a href="#features" className="hover:text-accent-gold">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pedagogy" className="hover:text-accent-gold">
                    Pedagogia
                  </a>
                </li>
                <li>
                  <a href="#narrative" className="hover:text-accent-gold">
                    Narrativa
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm text-foreground mb-4">
                Inspiração
              </h4>
              <p className="text-foreground/60 text-sm">
                Inspirado em Bibliomania, Duolingo e metodologias pedagógicas
                modernas.
              </p>
            </div>
          </div>
          <div className="divider-line mb-8" />
          <div className="text-center text-foreground/50 text-sm">
            <p>
              © 2026 Lexicoma. Desenvolvido com{" "}
              <span className="text-accent-gold">✦</span> para educadores e
              aprendizes.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
