import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Salad } from 'lucide-react';
import Plans from '@/components/Plans';
import NutritionService from '@/components/NutritionService'; // Imported NutritionService
import { Button } from '@/components/ui/button';

const PlansPage = () => {
  return (
    <>
      <Helmet>
        <title>Planos e Preços | FitPet - Reabilitação Animal</title>
        <meta name="description" content="Conheça nossos planos de reabilitação, academia pet, longevidade e atendimento a domicílio. Valores transparentes e opções para todas as necessidades do seu pet." />
      </Helmet>
      
      <div className="pt-20">
        <div className="bg-fitpet-purple text-white py-16 text-center">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Invista na Saúde do Seu Melhor Amigo</h1>
                <p className="text-lg md:text-xl text-purple-100 max-w-2xl mx-auto">
                    Transparência e cuidado em cada detalhe. Confira nossas modalidades de atendimento.
                </p>
                
                {/* Internal Navigation for the Page */}
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                   <button 
                     onClick={() => document.getElementById('physio-plans').scrollIntoView({ behavior: 'smooth' })}
                     className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full text-sm font-semibold transition-colors border border-white/20"
                   >
                     Reabilitação & Academia
                   </button>
                   <button 
                     onClick={() => document.getElementById('nutrition-plans').scrollIntoView({ behavior: 'smooth' })}
                     className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full text-sm font-bold transition-colors shadow-lg flex items-center gap-2"
                   >
                     <Salad className="w-4 h-4" />
                     Nutrição Veterinária
                   </button>
                </div>
            </div>
        </div>
        
        {/* Physio Plans Section */}
        <div id="physio-plans">
           <Plans />
        </div>

        {/* Divider / Transition Section */}
        <div className="bg-gradient-to-b from-gray-50 to-white py-12">
           <div className="container mx-auto px-4 text-center">
              <div className="inline-block p-3 rounded-full bg-green-100 mb-4">
                 <Salad className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Conheça também nossos planos de Nutrição</h2>
              <p className="text-gray-500">Alimentação natural e dietas personalizadas</p>
           </div>
        </div>

        {/* Nutrition Service Component Rendered Here as requested */}
        <div id="nutrition-plans">
          <NutritionService />
        </div>

        {/* Original CTA Section - Kept at bottom */}
        <section className="bg-gray-50 pb-24 pt-8 px-4">
          <motion.div initial={{
          opacity: 0,
          y: 40
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.7,
          ease: "easeOut"
        }} className="container mx-auto">
            <div className="bg-gradient-to-br from-fitpet-purple to-[#4c1d95] rounded-3xl shadow-xl p-8 md:p-16 text-center relative overflow-hidden group">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl transition-transform duration-700 group-hover:scale-110"></div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-fitpet-yellow opacity-10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl transition-transform duration-700 group-hover:scale-110"></div>

              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-10 leading-tight">
                  Quer saber se o seu pet se encaixa nos planos?
                </h2>
                
                <Link to="/unidades">
                  <Button size="lg" className="bg-fitpet-yellow text-fitpet-purple hover:bg-white hover:text-fitpet-purple font-black text-lg md:text-xl px-10 py-8 rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-fitpet-purple">
                    <Calendar className="mr-3 h-6 w-6" />
                    AGENDE SUA AVALIAÇÃO GRATUITA
                  </Button>
                </Link>
                
                <p className="mt-8 text-purple-200 text-sm md:text-base font-medium">A escolha do plano começa com uma avaliação. Agende em uma de nossas unidades. </p>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </>
  );
};
export default PlansPage;