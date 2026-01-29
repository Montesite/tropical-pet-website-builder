import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    content: "Rua Frederico de Castro Pereira, 1343",
    link: "https://maps.app.goo.gl/yf6KRvrtjkNiFfe4A",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "tropicalpet21@gmail.com",
    link: "mailto:tropicalpet21@gmail.com",
  },
  {
    icon: Clock,
    title: "Horário de funcionamento",
    content: "Seg-Sex: 07:00-16:00 | Sáb: 07:00-11:00",
    link: null,
  },
];

const Contact = () => {
  return (
    <section id="contato" className="py-20 lg:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Fale conosco
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Entre em contato
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Estamos prontos para atender você e transformar sua empresa em nossa parceira.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Informações de contato */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-5 rounded-xl bg-background border border-border"
              >
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <info.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    {info.title}
                  </h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{info.content}</p>
                  )}
                </div>
              </div>
            ))}

            {/* CTA WhatsApp */}
            <a
              href="https://wa.me/5599999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-xl bg-primary text-primary-foreground hover:bg-accent transition-colors"
            >
              <div className="p-3 rounded-xl bg-primary-foreground/20">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-semibold mb-1">
                  Fale pelo WhatsApp
                </h3>
                <p className="text-primary-foreground/80">
                  Resposta rápida e atendimento personalizado
                </p>
              </div>
            </a>
          </div>

          {/* Mapa */}
          <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1234567890123!2d-46.6388888!3d-23.5505556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAyLjAiUyA0NsKwMzgnMjAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Tropical Pet Industria"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
