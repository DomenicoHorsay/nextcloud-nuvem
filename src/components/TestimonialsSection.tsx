import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Carlos",
      role: "Designer Gráfico",
      content: "Eu sempre usei Google Drive, mas agora tenho minha própria nuvem. É como ter um cofre digital!",
      rating: 5,
      avatar: "👨‍🎨"
    },
    {
      name: "Luciana",
      role: "Microempresária", 
      content: "Uso para guardar fotos da família e documentos do escritório. Nunca mais perdi nada.",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "Roberto",
      role: "Técnico em TI",
      content: "Finalmente uma solução brasileira confiável. Meus clientes estão muito satisfeitos com a segurança.",
      rating: 5,
      avatar: "👨‍💻"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
            O que nossos clientes dizem
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Histórias reais de pessoas que escolheram ter controle total dos seus dados
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group p-8 bg-card rounded-xl shadow-soft border hover:shadow-medium transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative mb-6">
                <Quote className="w-8 h-8 text-cloud-blue/30 absolute -top-2 -left-2" />
                <p className="text-muted-foreground leading-relaxed relative z-10 italic">
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-cloud-orange fill-cloud-orange" />
                ))}
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;