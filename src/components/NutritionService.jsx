import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Salad, Stethoscope, Utensils, ShoppingCart, FileText, ArrowRight, Activity, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NutritionService = () => {
  const conditions = [
    "Cães saudáveis", "Inapetência", "Doença renal crônica", "Alergia",
    "Obesidade", "Diabetes", "Pancreatite", "Gastroenterite",
    "Insuficiência cardíaca", "Câncer", "Hipotireoidismo", "Hipertireoidismo",
    "Doença hepática", "Colite", "Constipação", "Diarréia",
    "Inflamação intestinal", "Deficiência imunológica", "Problemas articulares",
    "Dermatite", "Anemia", "Desnutrição"
  ];

  const handleWhatsApp = () => {
    window.open('https://api.whatsapp.com/send?phone=5519999631323&text=Ol%C3%A1,%20gostaria%20de%20agendar%20uma%20consulta%20nutricional%20avulsa!', '_blank');
  };

  const handleStripe = () => {
    window.open('https://buy.stripe.com/4gMbJ25Uwdki9B3bazgrS0y', '_blank');
  };

  return (
    <section className="bg-white">
      {/* Hero Section */}
      <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1549929557-c12f1ae2e752" 
            alt="Alimentação natural para pets" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 backdrop-blur-md border border-green-500/30 text-green-300 font-semibold mb-6">
              <Salad className="w-4 h-4" />
              <span>Nutrição Funcional Veterinária</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Obter um plano dietético <span className="text-green-400">caseiro</span> e/ou <span className="text-green-400">comercial</span> personalizado para seu cão!
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              Desenvolvemos dietas personalizadas (crua ou cozida) focadas na saúde e longevidade do seu pet, respeitando suas necessidades individuais e preferências.
            </p>
            <Button 
              onClick={() => document.getElementById('planos-nutri').scrollIntoView({ behavior: 'smooth' })}
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-8 py-6 rounded-xl shadow-lg shadow-green-900/20 transform transition hover:scale-105"
            >
              Ver Planos Disponíveis
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Conditions Section */}
      <div className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Em que casos podemos ajudar?</h2>
            <p className="text-gray-600 text-lg">A nutrição é a base da saúde. Atuamos desde a prevenção até o suporte ao tratamento de doenças crônicas.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {conditions.map((condition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100 flex items-center gap-3 group"
              >
                <div className="w-2 h-2 rounded-full bg-green-500 group-hover:scale-150 transition-transform" />
                <span className="text-gray-700 font-medium text-sm md:text-base">{condition}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="inline-block bg-white px-6 py-3 rounded-full shadow-sm text-fitpet-purple font-semibold border border-purple-100">
              <span className="mr-2">💡</span> Pets com múltiplas condições também podem ser atendidos
            </p>
          </div>
        </div>
      </div>

      {/* Consultation Process */}
      <div className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1694013688232-915c50257ac6" 
                  alt="Veterinária examinando cão" 
                  className="w-full h-full object-cover transform hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Activity className="text-green-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Acesso exclusivo</p>
                    <p className="font-bold text-gray-900">Portal FitPet</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600">Acompanhe a evolução, receitas e lista de compras diretamente pelo nosso app.</p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Como funciona o processo?</h2>
              <p className="text-lg text-gray-600 mb-8">
                Nossa equipe de veterinários nutrólogos realiza uma avaliação minuciosa para criar o plano perfeito.
              </p>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-fitpet-purple/10 flex items-center justify-center text-fitpet-purple">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Avaliação Clínica</h3>
                    <p className="text-gray-600">Anamnese completa, avaliação física e análise do histórico de saúde do seu pet.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-fitpet-purple/10 flex items-center justify-center text-fitpet-purple">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Análise de Exames</h3>
                    <p className="text-gray-600">Solicitação e interpretação de exames laboratoriais para garantir uma dieta segura e eficaz.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-fitpet-purple/10 flex items-center justify-center text-fitpet-purple">
                    <Utensils className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Planejamento Dietético</h3>
                    <p className="text-gray-600">Elaboração do cardápio (AN cozida, crua ou mista) com suplementação personalizada.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Plans */}
      <div id="planos-nutri" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Escolha a Melhor Opção</h2>
            <p className="text-gray-600 text-lg">Flexibilidade para quem precisa de uma consulta pontual ou acompanhamento contínuo.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
            
            {/* Option 1: Avulsa */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 flex flex-col"
            >
              <div className="p-8 flex-grow">
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                  <Calendar className="w-7 h-7 text-gray-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Consulta Nutricional Avulsa</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-gray-900">R$ 250</span>
                  <span className="text-gray-500">/sessão</span>
                </div>
                <p className="text-gray-600 mb-8 pb-8 border-b border-gray-100">
                  Ideal para tutores que buscam uma orientação inicial ou ajustes pontuais na dieta.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">Consulta única (presencial ou online)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">30 dias de acesso ao Portal FitPet</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">Tabela de transição alimentar</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">Lista de compras inteligente</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-400">
                    <div className="w-5 h-5 flex items-center justify-center">x</div>
                    <span className="text-sm decoration-slate-400">Sem retorno incluso</span>
                  </li>
                </ul>
              </div>
              <div className="p-8 bg-gray-50 border-t border-gray-100 mt-auto">
                <Button onClick={handleWhatsApp} className="w-full py-6 text-lg font-bold bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-100 transition-all">
                  AGENDAR CONSULTA
                </Button>
              </div>
            </motion.div>

            {/* Option 2: Black Nutri - Premium */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-800 flex flex-col relative"
            >
              <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-400 to-yellow-600 text-black text-xs font-bold px-4 py-1 rounded-bl-xl">
                MAIS VANTAJOSO
              </div>
              <div className="p-8 flex-grow">
                <div className="w-14 h-14 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-6">
                  <Star className="w-7 h-7 text-yellow-500 fill-yellow-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Plano Black Nutri</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">R$ 129,90</span>
                  <span className="text-gray-400">/mês</span>
                </div>
                <p className="text-gray-300 mb-8 pb-8 border-b border-gray-800">
                  Acompanhamento contínuo para garantir a melhor saúde e longevidade do seu pet.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                    <span className="text-gray-200 text-sm">Consultas ilimitadas (presencial/online)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                    <span className="text-gray-200 text-sm">Acompanhamento nutricional completo</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                    <span className="text-gray-200 text-sm">Acesso ilimitado ao Portal FitPet</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                    <span className="text-gray-200 text-sm">Ajustes de dieta conforme necessidade</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                    <span className="text-gray-200 text-sm">Fidelidade de 12 meses</span>
                  </li>
                </ul>
              </div>
              <div className="p-8 bg-gray-800 border-t border-gray-700 mt-auto">
                <Button onClick={handleStripe} className="w-full py-6 text-lg font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black shadow-lg shadow-yellow-500/20 border-none transition-all">
                  CONTRATAR PLANO
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1618788856642-8e491177d973" className="w-full h-full object-cover filter brightness-[0.25]" alt="Background" />
          <div className="absolute inset-0 bg-gradient-to-r from-fitpet-purple/90 to-purple-900/80"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Em dúvida sobre qual atendimento escolher?</h2>
          <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto">
            Agende sua Avaliação Gratuita e vamos indicar a melhor modalidade para o seu pet.
          </p>
          <Link to="/unidades">
            <Button size="lg" className="bg-white text-fitpet-purple hover:bg-gray-100 font-bold px-10 py-7 text-lg rounded-full shadow-2xl transition-transform hover:scale-105">
              AGENDAR AVALIAÇÃO GRATUITA
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NutritionService;