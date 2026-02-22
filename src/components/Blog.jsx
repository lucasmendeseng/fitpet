import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Blog = () => {
  const posts = [
    {
      title: 'Benefícios da Fisioterapia para Cães Idosos: Mais Qualidade de Vida na Melhor Idade',
      excerpt: 'Descubra como a fisioterapia pode aliviar dores, melhorar a mobilidade e proporcionar bem-estar para seu companheiro canino na terceira idade.',
      date: '15 de Maio, 2025',
      image: 'Pug dog with glasses looking smart',
    },
    {
      title: 'Cuidados Essenciais com Cães Idosos: Guia Completo FitPet para uma Velhice Saudável',
      excerpt: 'Seu amigo está envelhecendo? Aprenda sobre as necessidades específicas de cães idosos em nutrição, exercícios, saúde e bem-estar para garantir uma vida longa e feliz.',
      date: '23 de Maio, 2025',
      image: 'Golden retriever holding a flower in mouth',
    },
    {
      title: 'Quantos Anos Vive um Cachorro? Fatores e Cuidados FitPet para uma Vida Longa',
      excerpt: 'A expectativa de vida canina varia muito! Descubra os fatores que influenciam a longevidade do seu pet e como os cuidados preventivos e especializados da FitPet podem ajudar.',
      date: '24 de Maio, 2025',
      image: 'Jack russell terrier dog looking curious',
    },
  ];

  const handleReadMore = (title) => {
    toast({
      title: "Ler Artigo",
      description: "🚧 Este recurso não está implementado ainda!",
    });
  };

  return (
    <section id="blog" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-fitpet-purple mb-4">
            Dicas FitPet
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Informações valiosas para você cuidar ainda melhor da saúde e felicidade do seu pet.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              <div className="h-64 overflow-hidden">
                <img alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-fitpet-purple mb-4 line-clamp-3 leading-tight">
                  {post.title}
                </h3>
                
                <div className="flex items-center gap-2 text-sm text-fitpet-yellow font-medium mb-4">
                  <Calendar size={16} />
                  <span>{post.date}</span>
                </div>

                <p className="text-gray-600 mb-6 line-clamp-4 text-sm flex-grow">
                  {post.excerpt}
                </p>

                <button
                  onClick={() => handleReadMore(post.title)}
                  className="text-fitpet-purple font-bold flex items-center hover:text-purple-800 transition-colors text-sm mt-auto"
                >
                  Leia mais
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button
            onClick={() => {
              toast({
                title: "Ver Todas as Dicas",
                description: "🚧 Recurso em desenvolvimento!",
              });
            }}
            className="bg-fitpet-yellow hover:bg-yellow-400 text-fitpet-purple font-bold px-8 py-6 rounded-md"
          >
            Ver Todas as Dicas
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;