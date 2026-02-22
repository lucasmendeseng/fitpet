import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const handleSchedule = () => {
    // Redirect to WhatsApp link
    window.open("https://api.whatsapp.com/send?phone=5519999631323&text=Vim%20pelo%20Site,%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es", "_blank");
  };

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center bg-gradient-to-br from-[#6B2D8F] via-[#7C4DFF] to-[#448AFF] overflow-hidden text-center">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto space-y-8"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight drop-shadow-lg">
            Promovendo uma Vida Longa e Saudável para <br />
            <span className="text-white">Seu Melhor Amigo</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 font-light max-w-3xl mx-auto">
            FitPet: O Maior Centro de Longevidade Pet do Brasil.
          </p>

          <div className="pt-8">
            <Button
              onClick={handleSchedule}
              className="bg-fitpet-yellow hover:bg-yellow-400 text-fitpet-purple text-lg md:text-xl font-bold px-10 py-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              Agende uma Avaliação Gratuita
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white"
      >
        <div className="border-2 border-white/30 rounded-full p-2 animate-bounce">
            <ArrowDown className="w-6 h-6 text-white" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;