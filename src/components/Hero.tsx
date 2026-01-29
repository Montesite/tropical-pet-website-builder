import { ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const handleScrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Overlay com gradiente */}
      <div className="absolute inset-0 bg-gradient-to-r from-tropical-black/90 via-tropical-black/75 to-tropical-black/60" />
      
      {/* Padrão decorativo */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/50 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Conteúdo */}
          <div className="flex-1 text-center lg:text-left animate-fade-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6 leading-tight">
              Tropical Pet Industria
            </h1>
            <h2 className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl font-light leading-relaxed">
              Fabricação de garrafas PET com excelência em qualidade e preço competitivo. 
              Embalagens exclusivas e atendimento personalizado para cada parceiro.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start flex-wrap">
              <a
                href="https://wa.me/5599999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-primary/90 hover:shadow-tropical"
              >
                Seja nosso parceiro
                <ArrowRight size={20} />
              </a>
              <Link
                to="/vitrine"
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-accent px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-secondary hover:text-primary hover:shadow-lg"
              >
                <ShoppingBag size={20} />
                Ver vitrine
              </Link>
              <button
                onClick={handleScrollToContact}
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground/15 text-primary-foreground border-2 border-primary-foreground/40 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-primary-foreground/25 hover:border-primary-foreground/60"
              >
                Saiba mais
              </button>
            </div>
          </div>

          {/* Logo/Imagem */}
          <div className="flex-1 flex justify-center lg:justify-end animate-float">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl scale-110" />
              <img
                src={logo}
                alt="Tropical Pet Industria - Indústria de embalagens PET"
                className="relative w-64 md:w-80 lg:w-96 h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Onda decorativa */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
