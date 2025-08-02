import { Cloud, Shield, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-cloud-blue/20 p-2 rounded-lg">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">Allcloud Pro</h3>
            </div>
            <p className="text-white/80 mb-4 leading-relaxed">
              A primeira solução brasileira de nuvem privada empresarial, 
              desenvolvida para garantir total segurança e privacidade dos seus dados.
            </p>
            <div className="flex items-center gap-2 text-sm text-white/70">
              <Shield className="w-4 h-4" />
              <span>Certificado ISO 27001 • LGPD Compliant</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Soluções</h4>
            <ul className="space-y-2 text-white/80">
              <li>Nuvem Privada</li>
              <li>Backup Automático</li>
              <li>Sincronização</li>
              <li>Compartilhamento Seguro</li>
              <li>Colaboração</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-white/80">
              <li>Sobre Nós</li>
              <li>Segurança</li>
              <li>Privacidade</li>
              <li>Termos de Uso</li>
              <li>Central de Ajuda</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/80">
                <Phone className="w-4 h-4" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <Mail className="w-4 h-4" />
                <span>contato@allcloudpro.com.br</span>
              </div>
              <div className="flex items-start gap-3 text-white/80">
                <MapPin className="w-4 h-4 mt-1" />
                <span>São Paulo, SP<br />Brasil</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2024 Allcloud Pro. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-white/60">
              <span>CNPJ: 00.000.000/0001-00</span>
              <span>•</span>
              <span>Política de Privacidade</span>
              <span>•</span>
              <span>Termos de Serviço</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;