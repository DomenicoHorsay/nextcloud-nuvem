import { Users, UserCheck, Building2, Wrench } from "lucide-react";
import familyTechImg from "@/assets/family-tech.jpg";
import businessMeetingImg from "@/assets/business-meeting.jpg";

const TargetAudienceSection = () => {
  const audiences = [
    {
      icon: Users,
      title: "Famílias que querem guardar fotos com segurança",
      description: "Proteja memórias familiares com total privacidade e controle",
      color: "text-cloud-blue"
    },
    {
      icon: UserCheck,
      title: "Profissionais que lidam com documentos importantes",
      description: "Mantenha dados sensíveis seguros e sempre acessíveis",
      color: "text-cloud-green"
    },
    {
      icon: Building2,
      title: "Pequenas empresas que precisam de backup confiável",
      description: "Soluções empresariais sem a complexidade das grandes corporações",
      color: "text-cloud-purple"
    },
    {
      icon: Wrench,
      title: "Técnicos de informática que querem revender o serviço",
      description: "Oportunidade de negócio com produto já desenvolvido",
      color: "text-cloud-orange"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
            Ideal para:
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A Allcloud Pro atende diferentes necessidades com a mesma qualidade profissional
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {audiences.map((audience, index) => (
            <div 
              key={index}
              className="group p-8 bg-card rounded-xl shadow-soft border hover:shadow-medium transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-start gap-6">
                <div className="bg-muted/50 p-4 rounded-xl group-hover:bg-muted transition-colors">
                  <audience.icon className={`w-8 h-8 ${audience.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {audience.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative rounded-2xl overflow-hidden shadow-medium">
            <img 
              src={familyTechImg} 
              alt="Família usando tecnologia com segurança" 
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="font-bold text-lg">Para Famílias</h4>
              <p className="text-sm opacity-90">Proteção total para suas memórias</p>
            </div>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden shadow-medium">
            <img 
              src={businessMeetingImg} 
              alt="Reunião de negócios discutindo privacidade de dados" 
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="font-bold text-lg">Para Empresas</h4>
              <p className="text-sm opacity-90">Soluções profissionais confiáveis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudienceSection;