import { Check, Crown, Users, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

const PricingSection = () => {
  const plans = [
  {
    name: "Pessoal",
    price: "19,90",
    period: "/mês",
    description: "Perfeito para uso individual",
    icon: Users,
    color: "border-cloud-green",
    features: [
      "50 GB de espaço",
      "1 usuário",
      "Backup semanal",
      "Suporte por email",
      "Acesso web e mobile"
    ],
    buttonVariant: "outline" as const,
    link: "https://wa.me/5521964784827?text=Olá,%20me%20interessei%20pelo%20plano%20Pessoal%20de%2050GB%20da%20Allcloud%20Pro.%20Quero%20contratar!"
  },
  {
    name: "Profissional",
    price: "29,90", 
    period: "/mês",
    description: "Ideal para pequenos times",
    icon: Crown,
    color: "border-cloud-blue ring-2 ring-cloud-blue/20",
    popular: true,
    features: [
      "100 GB de espaço",
      "3 usuários",
      "Backup diário",
      "Suporte prioritário",
      "Compartilhamento avançado",
      "Editor de documentos"
    ],
    buttonVariant: "hero" as const,
    link: "https://wa.me/5521964784827?text=Olá,%20me%20interessei%20pelo%20plano%20Profissional%20de%20100GB%20da%20Allcloud%20Pro.%20Quero%20contratar!"
  },
  {
    name: "Empresarial",
    price: "49,90",
    period: "/mês", 
    description: "Para equipes maiores",
    icon: Building,
    color: "border-cloud-purple",
    features: [
      "200 GB de espaço",
      "Até 10 usuários",
      "Backup diário",
      "Suporte prioritário 24/7",
      "Relatórios de uso",
      "API personalizada"
    ],
    buttonVariant: "outline" as const,  
    link: "https://wa.me/5521964784827?text=Olá,%20me%20interessei%20pelo%20plano%20Empresarial%20de%20200GB%20da%20Allcloud%20Pro.%20Quero%20contratar!"
  }
];


  const includedFeatures = [
    "Acesso seguro e remoto",
    "Compartilhamento com senha", 
    "Visualizador de arquivos, galeria, e edição de docs"
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
            Escolha seu plano:
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Planos flexíveis para atender suas necessidades, desde uso pessoal até empresarial
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 bg-card rounded-2xl shadow-soft border-2 ${plan.color} hover:shadow-medium transition-all duration-300 hover:-translate-y-2`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-cloud-blue text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Mais Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
                  <plan.icon className="w-8 h-8 text-cloud-blue" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-foreground">R$ {plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.period}</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-cloud-green flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              
              {plan.link ? (
                <a
                  href={plan.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button variant={plan.buttonVariant} className="w-full" size="lg">
                    Escolher {plan.name}
                  </Button>
                </a>
              ) : (
                <Button variant={plan.buttonVariant} className="w-full" size="lg">
                  Escolher {plan.name}
                </Button>
              )}
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-card rounded-xl p-8 border">
          <h3 className="text-xl font-bold text-center mb-6 text-foreground">
            🔘 Todos os planos incluem:
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {includedFeatures.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 justify-center">
                <Check className="w-5 h-5 text-cloud-green" />
                <span className="text-muted-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
