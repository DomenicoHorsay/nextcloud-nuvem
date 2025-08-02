import { Shield, Phone, Mail, Clock, CheckCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-primary via-primary to-primary/90">
      <div className="absolute inset-0 opacity-20">
        <div style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          width: '100%',
          height: '100%'
        }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight">
            Transforme sua gestão de dados hoje mesmo
          </h2>
          <p className="text-xl lg:text-2xl mb-8 max-w-4xl mx-auto opacity-90 leading-relaxed">
            Junte-se a centenas de empresas que já escolheram a segurança e privacidade da Allcloud Pro
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-cloud-green/20 p-3 rounded-full">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Garantia de Segurança</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cloud-green" />
                <span className="text-white/90">Criptografia de nível militar</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cloud-green" />
                <span className="text-white/90">Conformidade com LGPD</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cloud-green" />
                <span className="text-white/90">Servidores em território nacional</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cloud-green" />
                <span className="text-white/90">Backup automático diário</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-cloud-blue/20 p-3 rounded-full">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Suporte Especializado</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cloud-blue" />
                <span className="text-white/90">Atendimento por telefone</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cloud-blue" />
                <span className="text-white/90">Suporte técnico por e-mail</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-cloud-blue" />
                <span className="text-white/90">Atendimento em horário comercial</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-cloud-blue" />
                <span className="text-white/90">Migração assistida gratuita</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-8 mb-8 max-w-4xl mx-auto border border-white/30">
            <h3 className="text-2xl font-bold text-white mb-6">
              Oferta Especial de Lançamento
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-cloud-green mb-2">💳</div>
                <p className="text-white/80">Cartão de crédito aceito</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cloud-blue mb-2">30%</div>
                <p className="text-white/80">Desconto no primeiro ano</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cloud-orange mb-2">0%</div>
                <p className="text-white/80">Taxa de setup</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <Button 
                variant="cta" 
                size="xl" 
                className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all duration-300 shadow-strong font-semibold"
              >
                Assinar Allcloud Pro agora
              </Button>
              
              <div className="flex items-center justify-center gap-6 text-sm text-white/80">
                <span>✅ Cartão de crédito aceito</span>
                <span>✅ Ativação imediata</span>
                <span>✅ Suporte incluído</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-white/70">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>(11) 9999-9999</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>contato@allcloudpro.com.br</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;