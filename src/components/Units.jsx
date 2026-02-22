import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Send, Printer, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Units = () => {
  const units = [
    {
      name: 'FitPet Matriz',
      address: 'Av. Pres. Kennedy, 840 - Nova Piracicaba, Piracicaba - SP, 13405-011',
      highlight: true,
      badge: 'Unidade mais próxima de você',
      mapLink: '#'
    },
    {
      name: 'FitPet Americana',
      address: 'R. Germano Giusti, 26 - Jardim Paulista, Americana - SP, 13468-276',
      highlight: false,
      mapLink: '#'
    }
  ];

  const handleSchedule = (unitName) => {
    toast({
      title: `Agendar em ${unitName}`,
      description: "🚧 Este recurso não está implementado ainda!",
    });
  };

  return (
    <section id="unidades" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-fitpet-purple mb-4">
            Onde nos Encontrar
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Encontre a unidade FitPet mais perto de você e venha nos fazer uma visita!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {units.map((unit, index) => (
            <motion.div
              key={unit.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white rounded-xl p-8 shadow-sm relative ${
                  unit.highlight ? 'border-2 border-fitpet-yellow' : 'border border-gray-100'
              }`}
            >
              {unit.badge && (
                <div className="inline-block bg-[#FFE8D6] text-[#7C2D12] text-sm font-bold px-4 py-1.5 rounded-full mb-4">
                    {unit.badge}
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-fitpet-purple mb-4">
                {unit.name}
              </h3>

              <div className="flex items-start gap-3 mb-8">
                <MapPin className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                <p className="text-gray-600 text-lg leading-relaxed">{unit.address}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => handleSchedule(unit.name)}
                  className="flex-1 bg-fitpet-yellow hover:bg-yellow-400 text-fitpet-purple font-bold py-6 rounded-md text-base"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Agendar Horário
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50 font-medium py-6 rounded-md text-base"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Ver no mapa
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
            <Button className="bg-fitpet-yellow hover:bg-yellow-400 text-fitpet-purple font-bold px-8 py-6 rounded-md">
                <Printer className="mr-2 h-5 w-5" />
                Ver Todas as Unidades
            </Button>
        </div>
      </div>
    </section>
  );
};

export default Units;