import { Cloud, Shield, Zap, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="relative bg-gradient-hero text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/5"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-white/15 p-5 rounded-3xl backdrop-blur-sm border border-white/20">
              <Cloud className="w-14 h-14 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="block text-white">Allcloud Pro</span>
            <span className="block text-white/90 text-3xl lg:text-5xl font-semibold mt-2">
              Sua nuvem privada, segura
            </span>
            <span className="block text-2xl lg:text-3xl font-normal text-white/80 mt-1">
              e 100% brasileira
            </span>
          </h1>
          
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-xl lg:text-2xl mb-8 opacity-95 leading-relaxed">
              Tenha controle total dos seus arquivos com criptografia avançada, 
              acesso remoto seguro e backup automático confiável.
            </p>
            <p className="text-lg opacity-80">
              Uma solução empresarial brasileira para quem valoriza privacidade e segurança de dados.
            </p>
          </div>
          
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mb-12">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
              <CheckCircle className="w-6 h-6 text-cloud-green" />
              <span className="text-lg font-medium">Privacidade garantida</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
              <Shield className="w-6 h-6 text-cloud-blue" />
              <span className="text-lg font-medium">Criptografia avançada</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
              <Zap className="w-6 h-6 text-cloud-orange" />
              <span className="text-lg font-medium">Alta performance</span>
            </div>
          </div>
          
<div className="space-y-4">
  <a
    href="https://wa.me/5521964784827?text=Olá,%20gostaria%20de%20agendar%20uma%20demonstração%20da%20Allcloud%20Pro%20com%20seu%20time."
    target="_blank"
    rel="noopener noreferrer"
  >
    <Button 
      variant="hero" 
      size="xl" 
      className="hover:scale-105 transition-all duration-300 shadow-strong"
    >
      Agende uma demonstração com nosso time
    </Button>
  </a>

  <p className="text-sm text-white/70">
    🔍 Apresentação guiada da plataforma •  📊 Recomendação conforme seu cenário  • 👨‍💻 Atendimento profissional
  </p>
</div>

        </div>
      </div>
    </header>
  );
};

export default Header;