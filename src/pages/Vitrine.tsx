import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoHeader from "@/assets/logo-header.png";
import { Link } from "react-router-dom";

const navItems = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Produtos", href: "/#produtos" },
  { label: "Segmentos", href: "/#segmentos" },
  { label: "Vitrine", href: "/vitrine" },
  { label: "Contato", href: "/#contato" },
];

const Vitrine = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [iframeHeight, setIframeHeight] = useState(0);

  useEffect(() => {
    const calculateHeight = () => {
      const headerHeight = 80;
      const availableHeight = window.innerHeight - headerHeight;
      setIframeHeight(availableHeight);
    };

    calculateHeight();
    window.addEventListener("resize", calculateHeight);
    
    // Prevenir scroll na página
    document.body.style.overflow = "hidden";
    
    // Esconder o badge do MonteSite na página da vitrine
    const badge = document.getElementById("montesite-footer-badge");
    if (badge) {
      badge.style.display = "none";
    }
    
    return () => {
      window.removeEventListener("resize", calculateHeight);
      document.body.style.overflow = "";
      // Mostrar o badge novamente ao sair da página
      if (badge) {
        badge.style.display = "";
      }
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      {/* Header fixo - 80px */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-background/95 backdrop-blur-md shadow-md">
        <div className="container mx-auto px-4 h-full">
          <nav className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logoHeader}
                alt="Tropical Pet Industria - Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  {item.href.startsWith("/") && !item.href.includes("#") ? (
                    <Link
                      to={item.href}
                      className="font-medium text-foreground transition-colors duration-200 hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="font-medium text-foreground transition-colors duration-200 hover:text-primary"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            {/* CTA Button Desktop */}
            <a
              href="https://wa.me/5599999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold transition-all duration-200 hover:bg-accent hover:shadow-tropical"
            >
              Fale conosco
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </nav>

          {/* Mobile Menu */}
          <div
            className={`md:hidden absolute top-20 left-0 right-0 bg-background shadow-lg transition-all duration-300 ${
              isMobileMenuOpen
                ? "opacity-100 visible translate-y-0"
                : "opacity-0 invisible -translate-y-4"
            }`}
          >
            <ul className="flex flex-col py-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  {item.href.startsWith("/") && !item.href.includes("#") ? (
                    <Link
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-6 py-3 font-medium text-foreground hover:bg-secondary hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-6 py-3 font-medium text-foreground hover:bg-secondary hover:text-primary transition-colors"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
              <li className="px-6 py-3">
                <a
                  href="https://wa.me/5599999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold"
                >
                  Fale conosco
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* Espaçador do header */}
      <div className="h-20 flex-shrink-0" />

      {/* Iframe - altura dinâmica */}
      <div className="flex-1 w-full">
        <iframe
          src="https://tropicalpet.egestor.com.br/vitrine/"
          style={{
            width: "100%",
            height: `${iframeHeight}px`,
            border: "none",
          }}
          title="Vitrine Tropical Pet"
        />
      </div>
    </div>
  );
};

export default Vitrine;
