import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, MessageCircle, Info, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const IntegrativaSection = () => {
  const handleWhatsApp = () => {
    window.open('https://api.whatsapp.com/send?phone=5519999631323&text=Gostaria%20de%20agendar%20uma%20consulta%20integrativa', '_blank');
  };

  return (
    <section className="bg-white min-h-[60vh] py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-800 font-semibold mb-6">
            <Leaf className="w-4 h-4" />
            <span>Medicina Integrativa</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Consultas Integrativas</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Unimos o melhor da medicina tradicional com terapias complementares como Cannabis Medicinal e Viscum Album, 
            oferecendo um tratamento holístico para casos oncológicos, dores crônicas e doenças degenerativas.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
          
          {/* Info Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-green-50 rounded-3xl p-8 md:p-12 h-full flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <Sparkles className="text-green-600" />
              Tratamentos Disponíveis
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 shrink-0 font-bold">1</div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Terapia Canabinoide</h4>
                  <p className="text-gray-600">Uso terapêutico de compostos da Cannabis para controle de dor, epilepsia e cuidados paliativos.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 shrink-0 font-bold">2</div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Viscum Album</h4>
                  <p className="text-gray-600">Terapia injetável complementar muito utilizada em oncologia para melhorar a qualidade de vida e imunidade.</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Pricing Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl border-2 border-green-100 shadow-xl p-8 relative overflow-hidden group hover:border-green-300 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 bg-green-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl">
              ATENDIMENTO PERSONALIZADO
            </div>
            
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Consulta Avulsa Integrativa</h3>
              <p className="text-gray-500 text-sm">Avaliação completa e prescrição</p>
            </div>

            <div className="flex justify-center items-baseline mb-8">
              <span className="text-5xl font-extrabold text-green-700">R$ 250</span>
              <span className="text-gray-500 font-medium ml-2">/sessão</span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                <Info className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                <span>Análise detalhada do histórico clínico</span>
              </div>
              <div className="flex items-center text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                <Info className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                <span>Definição de protocolos individualizados</span>
              </div>
              <div className="flex items-center text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                <Info className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                <span>Suporte para titulação de doses</span>
              </div>
            </div>

            <Button 
              onClick={handleWhatsApp}
              className="w-full py-6 text-lg font-bold bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-200 transition-all transform hover:scale-[1.02]"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              AGENDAR CONSULTA
            </Button>
            
            <p className="text-xs text-center text-gray-400 mt-4">
              * Necessário agendamento prévio
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default IntegrativaSection;