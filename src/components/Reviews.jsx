import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Reviews = () => {
  const reviews = [
    {
      name: 'Fernanda Vital',
      time: 'há 1 mês',
      rating: 5,
      text: 'Um espaço ótimo para os pets, as funcionárias são super atenciosas, gostam do que fazem.',
      // image: 'Woman with short hair', // Original human image removed
    },
    {
      name: 'Ka Santos',
      time: 'há 1 mês',
      rating: 5,
      text: 'Clínica ótima!!! As profissionais são competentes e simpáticas e muito atenciosas !!! Desde a recepção até as veterinárias!!',
      // image: 'Woman with sunglasses', // Original human image removed
    },
    {
      name: 'Daniela Galdi',
      time: 'há 2 meses',
      rating: 5,
      text: 'Resgatei um cachorro e nem eu acreditava que ele podia voltar a andar normal, e voltou graças a FitPet.',
      // image: 'Woman profile picture', // Original human image removed
    },
    {
      name: 'Huly Marques',
      time: 'há 3 meses',
      rating: 5,
      text: 'Minha Lili ama! Estamos há mais de 6 meses de tratamento, notando evolução dia a dia! Fora o carinho de toda a equipe.',
      // image: 'Woman with long dark hair', // Original human image removed
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-fitpet-purple mb-4">
            Depoimentos de Quem Confia
          </h2>
          <p className="text-lg text-gray-600">
            Veja o que os tutores dizem sobre a experiência de seus pets na FitPet.
          </p>
        </motion.div>

        {/* Google Reviews Widget Simulation */}
        <div className="max-w-6xl mx-auto bg-gray-50 rounded-xl p-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-gray-200 pb-6">
                <div className="flex items-baseline gap-3">
                    <span className="text-5xl font-bold text-gray-900">5.0</span>
                    <div className="flex flex-col">
                        <div className="flex text-yellow-400 text-xl">
                            ★★★★★
                        </div>
                        <span className="text-sm text-gray-500">69 avaliações ligado 
                            <span className="text-blue-500 font-medium ml-1">Google</span>
                        </span>
                    </div>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full px-6 py-2 mt-4 md:mt-0">
                    Avalie-nos no Google
                </Button>
            </div>

            {/* Carousel Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
                {reviews.map((review, i) => (
                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full">
                        <div className="flex items-start gap-3 mb-3">
                             <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden shrink-0">
                                {/* Dog Photo Avatars */}
                                {i === 0 && <img alt="Small fluffy dog smiling" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1651347897093-454b8b9ea5a1" />}
                                {i === 1 && <img alt="Golden retriever looking happy" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1693615774176-a5560f55ac49" />}
                                {i === 2 && <img alt="Pug with a curious expression" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1568133449861-b26babd80eb2" />}
                                {i === 3 && <img alt="Black labrador playing outdoors" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1534634389871-415d81094bac" />}
                             </div>
                             <div className="flex-1 min-w-0">
                                 <div className="flex items-center gap-1">
                                    <h4 className="font-bold text-sm text-gray-900 truncate">{review.name}</h4>
                                    <CheckCircle size={12} className="text-blue-500 fill-blue-500 text-white" />
                                 </div>
                                 <p className="text-xs text-gray-500">{review.time}</p>
                             </div>
                             <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="w-5 h-5" />
                        </div>
                        <div className="flex text-yellow-400 text-sm mb-2">
                            ★★★★★
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-4 leading-relaxed">
                            {review.text}
                        </p>
                         <button className="text-blue-500 text-xs font-medium mt-auto pt-2 text-left hover:underline">
                            Leia mais
                        </button>
                    </div>
                ))}
                
                <button className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-2 text-gray-600 hover:text-gray-900 z-10 hidden lg:block">
                    <ChevronRight size={24} />
                </button>
            </div>
            
            <div className="flex justify-center gap-2 mt-6">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
            </div>
            
            <div className="text-center mt-4">
                <span className="text-xs text-gray-400 font-medium bg-gray-200 px-2 py-1 rounded">Free Google Reviews Widget</span>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;