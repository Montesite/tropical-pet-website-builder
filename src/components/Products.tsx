import { Package, Palette, Tag, Truck, CheckCircle, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import productsBottles from "@/assets/products-bottles.jpg";
import customLabels from "@/assets/custom-labels.jpg";

const features = [
  {
    icon: Package,
    title: "Garrafas PET",
    description: "Fabricação de garrafas PET em diversos tamanhos e formatos para atender às necessidades do seu negócio.",
  },
  {
    icon: Palette,
    title: "Embalagens exclusivas",
    description: "Desenvolvemos embalagens personalizadas e exclusivas para destacar sua marca no mercado.",
  },
  {
    icon: Tag,
    title: "Rotulagem",
    description: "Serviço completo de rotulagem dos nossos produtos, pronto para comercialização.",
  },
  {
    icon: Truck,
    title: "Atendimento exclusivo",
    description: "Cada cliente é único. Oferecemos atendimento personalizado para entender e atender suas demandas.",
  },
];

const benefits = [
  "Preços competitivos",
  "Alta qualidade garantida",
  "Prazos de entrega cumpridos",
  "Suporte técnico especializado",
  "Personalização sob medida",
  "Parceria de longo prazo",
];

const Products = () => {
  return (
    <section id="produtos" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            O que oferecemos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Produtos e serviços
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Soluções completas em embalagens PET para impulsionar seu negócio com qualidade e eficiência.
          </p>
        </div>

        {/* Grid de imagens dos produtos */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="relative rounded-2xl overflow-hidden group">
            <img
              src={productsBottles}
              alt="Variedade de garrafas PET fabricadas pela Tropical Pet"
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tropical-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-primary-foreground">
              <h3 className="font-heading font-bold text-xl">Variedade de formatos</h3>
              <p className="text-sm opacity-90">Garrafas para todos os segmentos</p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden group">
            <img
              src={customLabels}
              alt="Garrafas com rótulos personalizados"
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-tropical-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 text-primary-foreground">
              <h3 className="font-heading font-bold text-xl">Rotulagem profissional</h3>
              <p className="text-sm opacity-90">Destaque sua marca no mercado</p>
            </div>
          </div>
        </div>

        {/* Grid de produtos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Vitrine - Seção Destacada */}
        <div className="relative mb-16 rounded-3xl overflow-hidden">
          {/* Background com gradiente animado */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-tropical-green-light opacity-90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
          
          <div className="relative p-8 md:p-12 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Conteúdo */}
              <div className="text-primary-foreground">
                <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">Novidade</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                  Conheça nossa vitrine online
                </h3>
                <p className="text-primary-foreground/90 text-lg mb-6 leading-relaxed">
                  Explore nosso catálogo completo de garrafas PET! Na nossa vitrine você encontra 
                  todos os modelos, tamanhos e especificações dos nossos produtos. 
                  Faça seu pedido de forma rápida e prática.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-foreground/90" />
                    <span>Catálogo completo de produtos</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-foreground/90" />
                    <span>Preços atualizados</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-foreground/90" />
                    <span>Pedidos online simplificados</span>
                  </li>
                </ul>
                <Link
                  to="/vitrine"
                  className="inline-flex items-center gap-3 bg-primary-foreground text-accent px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:bg-secondary hover:text-primary hover:shadow-xl group"
                >
                  <ShoppingBag className="w-6 h-6" />
                  Acessar vitrine
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Ilustração/Ícone decorativo */}
              <div className="hidden lg:flex justify-center items-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary-foreground/10 rounded-full blur-3xl scale-150" />
                  <div className="relative bg-primary-foreground/20 backdrop-blur-sm p-12 rounded-3xl border border-primary-foreground/30">
                    <ShoppingBag className="w-32 h-32 text-primary-foreground" strokeWidth={1} />
                  </div>
                  {/* Elementos decorativos */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-foreground/30 rounded-full animate-pulse" />
                  <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-primary-foreground/20 rounded-full animate-pulse delay-300" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefícios */}
        <div className="bg-gradient-tropical rounded-3xl p-8 md:p-12 text-primary-foreground">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                Por que escolher a Tropical Pet?
              </h3>
              <p className="text-primary-foreground/80 text-lg">
                Combinamos experiência, qualidade e compromisso para entregar as melhores 
                soluções em embalagens PET do mercado.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary-foreground/90 flex-shrink-0" />
                  <span className="text-primary-foreground/90">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
