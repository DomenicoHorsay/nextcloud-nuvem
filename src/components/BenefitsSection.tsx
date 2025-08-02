import { 
  CheckCircle, 
  Cloud, 
  Shield, 
  Zap, 
  Smartphone, 
  Share2, 
  FileImage, 
  Edit3,
  Ban
} from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    { icon: Cloud, text: "Nuvem 100% privada e personalizada (com seu nome, se quiser)" },
    { icon: Shield, text: "Backup automático" },
    { icon: Zap, text: "Upload e download de arquivos em alta velocidade" },
    { icon: Smartphone, text: "Acesso por navegador, celular ou app" },
    { icon: Share2, text: "Compartilhamento com link e senha" },
    { icon: FileImage, text: "Visualização de imagens, vídeos e PDFs" },
    { icon: Edit3, text: "Editor de documentos online (Word, Excel, etc)" },
    { icon: Ban, text: "Sem anúncios, sem coleta de dados" }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
            O que você recebe com a Allcloud Pro:
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Uma solução completa de armazenamento em nuvem com total controle e privacidade
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group p-6 bg-card rounded-xl shadow-soft border hover:shadow-medium transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="bg-cloud-green/10 p-3 rounded-lg group-hover:bg-cloud-green/20 transition-colors">
                  <benefit.icon className="w-6 h-6 text-cloud-green" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-cloud-green" />
                    <span className="font-semibold text-foreground">Incluído</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;