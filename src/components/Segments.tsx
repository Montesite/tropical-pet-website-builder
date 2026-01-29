import { Utensils, Wine, Sparkles, FlaskConical, Factory, MoreHorizontal } from "lucide-react";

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
    <section id="segmentos" className="py-20 lg:py-28 bg-background">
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

        {/* Grid de segmentos */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl border border-border bg-background overflow-hidden hover:border-primary/40 transition-all duration-300"
            >
              {/* Background decorativo */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-secondary text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <segment.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                  {segment.title}
                </h3>
                <p className="text-muted-foreground">
                  {segment.description}
                </p>
              </div>
            </div>
          ))}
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
