import React from 'react';
import { motion } from 'framer-motion';
import { Target, BookOpen, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Nossa Missão',
      description: 'Proporcionar saúde, bem-estar e longevidade aos pets através de tratamentos preventivos e reabilitadores de excelência, fortalecendo o vínculo entre tutores e seus animais.',
    },
    {
      icon: BookOpen,
      title: 'Nossa História',
      description: 'Com anos de dedicação e estudo contínuo, a FitPet se consolidou como referência em longevidade pet, sempre buscando as mais recentes inovações na medicina veterinária.',
    },
    {
      icon: Award,
      title: 'Nossos Diferenciais',
      description: 'Equipe multidisciplinar altamente qualificada, tratamentos personalizados, tecnologia avançada e um ambiente acolhedor pensado para o conforto do seu pet.',
    },
  ];

  return (
    <section id="quem-somos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-fitpet-purple mb-6">
            Quem Somos
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conheça a FitPet, o centro de longevidade que está revolucionando o cuidado com os animais.
          </p>
        </motion.div>

        {/* Main Content Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <img alt="Fachada moderna da FitPet com detalhes em amarelo" className="w-full h-[500px] object-cover" src="https://horizons-cdn.hostinger.com/c0cf76be-be99-4186-b428-3a7604ca7c84/ce7743ff370475ef2723510820e41a65.jpg" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-fitpet-purple">
              Dra. Mara Martins e a FitPet
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Fundada pela Dra. Mara Martins, médica veterinária com vasta experiência em fisioterapia e reabilitação animal, a FitPet nasceu do desejo de oferecer um cuidado integrado e inovador, focado na qualidade de vida e longevidade dos pets.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nossa abordagem combina tecnologia de ponta com um toque humano e carinhoso, garantindo que cada animal receba o tratamento personalizado que merece.
            </p>
          </motion.div>
        </div>

        {/* Features Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-gray-100"
            >
              <div className="bg-fitpet-purple w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto border-4 border-purple-100">
                <feature.icon className="text-fitpet-yellow" size={32} />
              </div>
              <h4 className="text-xl font-bold text-fitpet-purple mb-4">
                {feature.title}
              </h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;