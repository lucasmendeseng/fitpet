import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Bone, Activity, Wind, Sprout, Leaf, Smile, Zap, Waves } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: 'Nutrição Especializada',
      description: 'Planos alimentares personalizados para emagrecimento e suporte nutricional em doenças renais, urinárias, diabetes, vômitos e diarreia.',
    },
    {
      icon: Bone,
      title: 'Fisioterapia Veterinária',
      description: 'Tratamentos para recuperação de lesões, alívio da dor e melhora da mobilidade com técnicas avançadas.',
    },
    {
      icon: Activity,
      title: 'Acupuntura Veterinária',
      description: 'Terapia milenar para equilíbrio energético, controle da dor crônica e bem-estar geral.',
    },
    {
      icon: Wind,
      title: 'Ozonioterapia',
      description: 'Terapia complementar para controle da dor, inflamação e suporte imunológico, com aplicações seguras como fluidoterapia, auto-hemoterapia, intrarretal, bagging e uso local.',
    },
    {
      icon: Sprout,
      title: 'Viscum Album',
      description: 'Terapia biológica utilizada para modulação imunológica, especialmente em pacientes oncológicos, crônicos e geriátricos.',
    },
    {
      icon: Leaf,
      title: 'Cannabis Medicinal',
      description: 'Cannabis Medicinal Veterinária. Indicada para dor crônica, inflamação, ansiedade e doenças neurológicas, com prescrição e acompanhamento veterinário.',
    },
    {
      icon: Smile,
      title: 'Odontologia Veterinária',
      description: 'Atendimento odontológico especializado com avaliação completa, radiografia intraoral e tratamento periodontal avançado.',
    },
    {
      icon: Zap,
      title: 'Laserterapia Veterinária',
      description: 'Recurso terapêutico para alívio da dor, redução da inflamação e aceleração da cicatrização tecidual.',
    },
    {
      icon: Waves,
      title: 'Hidroesteira e Natação',
      description: 'Exercícios aquáticos de baixo impacto para reabilitação, fortalecimento muscular, condicionamento físico e melhora da mobilidade.',
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-fitpet-purple mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços para garantir a longevidade e o bem-estar do seu companheiro.
          </p>
        </motion.div>

        {/* Unified Grid: 3 columns, centering the last item if odd number */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-lg p-10 text-center hover:border-fitpet-purple transition-colors duration-300 shadow-sm hover:shadow-md flex flex-col items-center h-full"
            >
              <div className="bg-fitpet-purple w-16 h-16 rounded-full flex items-center justify-center mb-6 shrink-0">
                <service.icon className="text-fitpet-yellow" size={32} />
              </div>
              <h3 className="text-xl font-bold text-fitpet-purple mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm flex-grow">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;