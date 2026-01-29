import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-tropical-black text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start">
            <img
              src={logo}
              alt="Tropical Pet Industria"
              className="h-16 w-auto mb-4"
            />
          </div>

          {/* Links rápidos */}
          <div className="text-center">
            <nav className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#inicio" className="hover:text-primary transition-colors">
                Início
              </a>
              <a href="#sobre" className="hover:text-primary transition-colors">
                Sobre
              </a>
              <a href="#produtos" className="hover:text-primary transition-colors">
                Produtos
              </a>
              <a href="#segmentos" className="hover:text-primary transition-colors">
                Segmentos
              </a>
              <a href="#contato" className="hover:text-primary transition-colors">
                Contato
              </a>
            </nav>
          </div>

          {/* Contato */}
          <div className="text-center md:text-right text-sm text-primary-foreground/70">
            <p>tropicalpet21@gmail.com</p>
            <p>Rua Frederico de Castro Pereira, 1343</p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            © {currentYear} Tropical Pet Industria. Todos os direitos reservados.
          </p>
          <p className="mt-1">CNPJ: 37.210.653/0001-05</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
