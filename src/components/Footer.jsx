import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Youtube, Linkedin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const handleWhatsApp = () => {
    const whatsappUrl = "https://api.whatsapp.com/send?phone=5519999631323&text=Vim%20pelo%20Site,%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es";
    window.open(whatsappUrl, '_blank');
    toast({
      title: "WhatsApp",
      description: "Redirecionando para o WhatsApp...",
    });
  };

  const handleLinkClick = (e, hash) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
            const element = document.querySelector(hash);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else {
        const element = document.querySelector(hash);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contato" className="bg-[#6B2D8F] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
            {/* Logo and Description Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
                <img
                    src="https://horizons-cdn.hostinger.com/c0cf76be-be99-4186-b428-3a7604ca7c84/0e89be51da7079bb0e7678587f0eb8b0.jpg"
                    alt="FitPet Logo"
                    className="h-10 sm:h-12"
                />
            </Link>
            <p className="text-white/90 mb-8 text-sm leading-relaxed">
              O maior Centro de Longevidade Pet do Brasil, dedicado a promover uma vida longa e saudável para seu melhor amigo.
            </p>
            <Button
                onClick={handleWhatsApp}
                className="bg-fitpet-yellow hover:bg-yellow-400 text-fitpet-purple font-bold w-full py-6 rounded-lg"
            >
                <MessageCircle className="mr-2 h-5 w-5" />
                Fale Conosco no WhatsApp
            </Button>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-3 grid md:grid-cols-3 gap-8 pt-4">
            <div>
                <h4 className="text-fitpet-yellow font-bold text-lg mb-6">Empresa</h4>
                <ul className="space-y-4 text-sm">
                    <li><a href="/#quem-somos" onClick={(e) => handleLinkClick(e, '#quem-somos')} className="hover:text-fitpet-yellow transition-colors">Quem Somos</a></li>
                    <li><a href="/#servicos" onClick={(e) => handleLinkClick(e, '#servicos')} className="hover:text-fitpet-yellow transition-colors">Serviços</a></li>
                    <li><a href="/#contato" onClick={(e) => handleLinkClick(e, '#contato')} className="hover:text-fitpet-yellow transition-colors">Contato</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-fitpet-yellow font-bold text-lg mb-6">Recursos</h4>
                <ul className="space-y-4 text-sm">
                    <li><Link to="/precos" className="hover:text-fitpet-yellow transition-colors">Preços</Link></li>
                    <li><Link to="/unidades" className="hover:text-fitpet-yellow transition-colors">Unidades</Link></li>
                    <li><Link to="/" className="hover:text-fitpet-yellow transition-colors">Home</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="text-fitpet-yellow font-bold text-lg mb-6">Legal</h4>
                <ul className="space-y-4 text-sm">
                    <li><a href="#" className="hover:text-fitpet-yellow transition-colors">Termos de Uso</a></li>
                    <li><a href="#" className="hover:text-fitpet-yellow transition-colors">Política de Privacidade</a></li>
                </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/80 text-center md:text-left">
            © 2025 FitPet. Todos os direitos reservados.
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="text-white hover:text-fitpet-yellow transition-colors"><Instagram size={24} /></a>
            <a href="#" className="text-white hover:text-fitpet-yellow transition-colors"><Facebook size={24} /></a>
            <a href="#" className="text-white hover:text-fitpet-yellow transition-colors"><Youtube size={24} /></a>
            <a href="#" className="text-white hover:text-fitpet-yellow transition-colors"><Linkedin size={24} /></a>
          </div>
        </div>
        
        <div className="mt-8 text-center text-[10px] text-white/40">
            As informações contidas neste site não substituem o aconselhamento veterinário profissional. Consulte sempre um veterinário qualificado para questões de saúde do seu pet.
        </div>
      </div>
    </footer>
  );
};

export default Footer;