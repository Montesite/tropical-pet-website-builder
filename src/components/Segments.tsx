import { Utensils, Wine, Sparkles, FlaskConical, Factory, MoreHorizontal } from "lucide-react";
import segmentsBeverage from "@/assets/segments-beverage.jpg";

const segments = [
  {
    icon: Utensils,
    title: "Alimentícia",
    description: "Embalagens para indústrias alimentícias com padrões de qualidade e segurança.",
  },
  {
    icon: Wine,
    title: "Bebidas",
    description: "Garrafas PET para refrigerantes, sucos, águas e outras bebidas.",
  },
  {
    icon: Sparkles,
    title: "Sanitizantes",
    description: "Embalagens resistentes para produtos de limpeza e sanitização.",
  },
  {
    icon: FlaskConical,
    title: "Xaropes",
    description: "Frascos adequados para xaropes farmacêuticos e alimentícios.",
  },
  {
    icon: Factory,
    title: "Industrial",
    description: "Soluções para diversos segmentos industriais com personalização.",
  },
  {
    icon: MoreHorizontal,
    title: "E muito mais",
    description: "Atendemos diversos outros segmentos. Entre em contato e conheça.",
  },
];

const Segments = () => {
  return (
    <section id="segmentos" className="py-20 lg:py-28 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Atuação
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Segmentos que atendemos
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Nossa versatilidade nos permite atender diversos setores do mercado com soluções personalizadas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Imagem */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={segmentsBeverage}
                alt="Linha de produção de garrafas PET para bebidas"
                className="w-full h-[450px] object-cover"
              />
            </div>
            {/* Decoração */}
            <div className="absolute -z-10 -bottom-4 -left-4 w-full h-full bg-primary/20 rounded-2xl" />
          </div>

          {/* Grid de segmentos */}
          <div className="grid sm:grid-cols-2 gap-4">
            {segments.map((segment, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-xl border border-border bg-background overflow-hidden hover:border-primary/40 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <segment.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground mb-1">
                      {segment.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {segment.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Não encontrou seu segmento? Não se preocupe, podemos atender sua demanda!
          </p>
          <a
            href="https://wa.me/5599999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-accent hover:shadow-tropical"
          >
            Fale com nossa equipe
          </a>
        </div>
      </div>
    </section>
  );
};

export default Segments;
