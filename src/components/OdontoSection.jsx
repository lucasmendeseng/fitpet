import React from 'react';
import { motion } from 'framer-motion';
import { Smile, Calendar, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const OdontoSection = () => {
  const handleSchedule = () => {
    // Directs to WhatsApp for simplicity as requested, or could go to Units page
    window.open('https://api.whatsapp.com/send?phone=5519999631323&text=Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20gratuita', '_blank');
  };

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white min-h-[60vh] py-16">
      <div className="container mx-auto px-4">
        
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100">
          <div className="grid md:grid-cols-2">
            
            {/* Image Side */}
            <div className="relative h-64 md:h-auto bg-blue-600 flex flex-col justify-center items-center p-8 text-white text-center">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1598585250462-8e7c13203f57?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
              <Smile className="w-16 h-16 mb-4 relative z-10" />
              <h2 className="text-3xl font-bold relative z-10 mb-2">Serviços Odontológicos</h2>
              <p className="relative z-10 text-blue-100">Saúde começa pela boca</p>
            </div>

            {/* Content Side */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tratamento Periodontal</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                O tratamento periodontal é essencial para prevenir doenças cardíacas, renais e hepáticas em seu pet. 
                Realizamos a limpeza de tártaro (profilaxia) e tratamentos gengivais com segurança e monitoramento anestésico completo.
              </p>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 mb-8">
                <div className="flex items-start gap-3">
                  <AlertCircle className="text-blue-600 w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">Avaliação Gratuita</h4>
                    <p className="text-sm text-blue-700">
                      Realizamos uma avaliação oral <strong>gratuita</strong> para orçamento do tratamento periodontal cirúrgico.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2" />
                  <span>Prevenção de mau hálito</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2" />
                  <span>Evita perda dentária precoce</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mr-2" />
                  <span>Equipe especializada</span>
                </div>
              </div>

              <Button 
                onClick={handleSchedule}
                className="w-full py-6 font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                <Calendar className="mr-2 h-5 w-5" />
                AGENDAR AVALIAÇÃO GRATUITA
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
            <Link to="/unidades" className="inline-flex items-center text-gray-500 hover:text-blue-600 transition-colors font-medium">
                Ver unidades disponíveis <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
        </div>

      </div>
    </section>
  );
};

export default OdontoSection;