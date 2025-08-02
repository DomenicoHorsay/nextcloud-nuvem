import { AlertTriangle, Eye, Database, Shield } from "lucide-react";
import securityWorkImg from "@/assets/security-work.jpg";

const ProblemSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-foreground">
              Está cansado de confiar seus arquivos a empresas que você não conhece?
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-soft border">
                <AlertTriangle className="w-8 h-8 text-cloud-orange mt-1 animate-pulse" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Seus documentos estão mesmo seguros no Google Drive?</h3>
                  <p className="text-muted-foreground">Você não tem controle sobre quem pode acessar seus dados.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-soft border">
                <Eye className="w-8 h-8 text-cloud-purple mt-1 animate-pulse delay-100" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Você sabe quem pode acessar suas fotos e arquivos?</h3>
                  <p className="text-muted-foreground">Grandes empresas podem monitorar e analisar seus dados pessoais.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-card rounded-xl shadow-soft border">
                <Database className="w-8 h-8 text-cloud-blue mt-1 animate-pulse delay-200" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Já perdeu algo por falta de backup?</h3>
                  <p className="text-muted-foreground">Dependência de serviços externos pode resultar em perda de dados.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-card rounded-xl border">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-8 h-8 text-cloud-green" />
                <h3 className="text-xl font-bold">Com a Allcloud Pro, você é o dono da sua nuvem.</h3>
              </div>
              <p className="text-muted-foreground">
                Tudo fica guardado num servidor privado, protegido, com acesso somente seu.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src={securityWorkImg} 
              alt="Pessoa trabalhando com segurança digital" 
              className="rounded-2xl shadow-strong w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;