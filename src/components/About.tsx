import { Target, Eye, Heart, Calendar, Award, Users } from "lucide-react";
import aboutFactory from "@/assets/about-factory.jpg";

const stats = [
  { icon: Calendar, value: "Desde 2021", label: "No mercado" },
  { icon: Award, value: "100%", label: "Qualidade" },
  { icon: Users, value: "Diversos", label: "Parceiros" },
];

const About = () => {
  return (
    <section id="sobre" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Quem somos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Sobre a Tropical Pet
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprometidos com a qualidade e satisfação de cada cliente desde o primeiro dia.
          </p>
        </div>

        {/* Conteúdo principal */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Imagem da fábrica */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={aboutFactory}
                alt="Fábrica de garrafas PET - Tropical Pet Industria"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tropical-black/40 to-transparent" />
            </div>
            {/* Card flutuante */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-tropical hidden md:block">
              <div className="text-3xl font-bold">+4</div>
              <div className="text-sm opacity-90">Anos de experiência</div>
            </div>
          </div>

          {/* Texto e valores */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="prose prose-lg">
              <p className="text-foreground/80 text-lg leading-relaxed">
                Somos uma indústria de garrafa PET onde nosso foco é a <strong className="text-primary">qualidade e o preço</strong>. 
                Oferecemos serviços de embalagens exclusivas, rotulagem de nossos produtos e o atendimento exclusivo, 
                tornando assim cada cliente único.
              </p>
              <p className="text-foreground/80 text-lg leading-relaxed">
                Desde 2021, a fim de firmar parcerias com os nossos clientes, a Tropical Pet fornece produtos 
                e serviços para agregar às necessidades da sua empresa. Entre em contato e torne-se um dos nossos parceiros!
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cards de Missão, Visão, Valores */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="group p-6 rounded-2xl card-gradient border border-border hover:shadow-md transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  Nossa missão
                </h3>
                <p className="text-muted-foreground text-sm">
                  Fornecer embalagens PET de alta qualidade com preços competitivos, 
                  contribuindo para o sucesso dos nossos parceiros.
                </p>
              </div>
            </div>
          </div>

          <div className="group p-6 rounded-2xl card-gradient border border-border hover:shadow-md transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  Nossa visão
                </h3>
                <p className="text-muted-foreground text-sm">
                  Ser referência no mercado de embalagens PET, reconhecida pela excelência 
                  em produtos e atendimento personalizado.
                </p>
              </div>
            </div>
          </div>

          <div className="group p-6 rounded-2xl card-gradient border border-border hover:shadow-md transition-all duration-300">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  Nossos valores
                </h3>
                <p className="text-muted-foreground text-sm">
                  Qualidade, transparência, compromisso com prazos, atendimento exclusivo 
                  e construção de parcerias duradouras.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
