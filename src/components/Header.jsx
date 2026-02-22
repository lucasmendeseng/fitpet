import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', href: '/#inicio', isPage: false },
    { name: 'Quem Somos', href: '/#quem-somos', isPage: false },
    { name: 'Serviços', href: '/#servicos', isPage: false },
    { name: 'Preços', href: '/precos', isPage: true }, // Renamed from Planos
    { name: 'Unidades', href: '/unidades', isPage: true },
    { name: 'Contato', href: '/#contato', isPage: false },
  ];

  const handleSchedule = () => {
    toast({
      title: "Agendar Avaliação",
      description: "🚧 Este recurso não está implementado ainda—mas não se preocupe! Você pode solicitá-lo no seu próximo prompt! 🚀",
    });
  };

  const handleNavClick = (e, href, isPage) => {
    if (isPage) {
      setIsMobileMenuOpen(false);
      return;
    }

    e.preventDefault();
    
    if (href.includes('#')) {
      const targetId = href.split('#')[1];
      
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      navigate(href);
    }
    
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <Link to="/" className="flex items-center gap-2">
                <img
                    src="https://horizons-cdn.hostinger.com/c0cf76be-be99-4186-b428-3a7604ca7c84/f76e02d45c06b4659ffd15a4cc8b0101.png"
                    alt="FitPet Logo"
                    className="h-8 sm:h-10"
                />
            </Link>
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = location.pathname.startsWith(item.href) && item.href !== '/';
              return (
                <div key={item.name} className="relative group">
                  {item.isPage ? (
                    <Link
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-fitpet-purple hover:text-purple-900 font-medium text-[15px] flex items-center gap-1 ${isActive ? 'font-bold underline underline-offset-4' : ''}`}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href, item.isPage)}
                        className="text-fitpet-purple hover:text-purple-900 font-medium text-[15px] flex items-center gap-1 cursor-pointer"
                    >
                        {item.name}
                        {item.hasDropdown && <ChevronDown size={14} />}
                    </a>
                  )}
                </div>
              );
            })}
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:block"
          >
            <Button
              onClick={handleSchedule}
              className="bg-fitpet-yellow hover:bg-fitpet-yellow/90 text-fitpet-purple font-bold px-6 py-5 rounded-md transition-all duration-300 shadow-sm"
            >
              <Phone className="mr-2 h-4 w-4" />
              Agendar Avaliação
            </Button>
          </motion.div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-fitpet-purple hover:text-purple-900 transition-colors"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200 absolute w-full"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4 shadow-xl">
              {navItems.map((item) => (
                 item.isPage ? (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-gray-700 hover:text-fitpet-purple transition-colors font-medium py-2"
                    >
                      {item.name}
                    </Link>
                 ) : (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href, item.isPage)}
                      className="text-gray-700 hover:text-fitpet-purple transition-colors font-medium py-2"
                    >
                      {item.name}
                    </a>
                 )
              ))}
              <Button
                onClick={handleSchedule}
                className="bg-fitpet-yellow hover:bg-fitpet-yellow/90 text-fitpet-purple font-bold w-full rounded-md"
              >
                Agendar Avaliação
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;