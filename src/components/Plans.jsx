import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Heart, Activity, Home, Award, FileText, ExternalLink, BarChart3, Clock, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import MonthlyPlanComparison from './MonthlyPlanComparison';

const PlanCard = ({
  plan,
  index,
  onSelect
}) => {
  const Icon = plan.icon;
  // Initialize as null to require explicit user selection
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const handleAvulsaClick = () => {
    if (!selectedUnit) return;
    if (selectedUnit === 'piracicaba') {
      window.open('https://app.wellpethub.com.br/agenda/fitpetmatriz?serv=sess%C3%A3o-avulsa', '_blank');
    } else {
      window.open('https://app.wellpethub.com.br/agenda/fitpetamericana?serv=sess%C3%A3o-avulsa---americana', '_blank');
    }
  };

  const handleDomicilioClick = () => {
    if (!selectedCity) return;
    if (selectedCity === 'piracicaba') {
      window.open('https://app.wellpethub.com.br/agenda/fitpetmatriz?serv=sess%C3%A3o-a-domic%C3%ADlio---pircacibaca', '_blank');
    } else {
      window.open('https://api.whatsapp.com/send?phone=5519999631323&text=Vim%20pelo%20Site,%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es', '_blank');
    }
  };

  // For subscription plans, use the passed onSelect handler which opens the modal
  const handleSubscriptionClick = () => {
    onSelect(plan);
  };

  return <motion.div initial={{
    opacity: 0,
    y: 30
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true
  }} transition={{
    duration: 0.6,
    delay: index * 0.1
  }} className={`relative flex flex-col rounded-2xl p-8 border-2 transition-all duration-300 ${plan.color} ${plan.highlight ? 'scale-105 z-10' : 'hover:border-fitpet-purple/50'}`}>
      {plan.highlight && <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-fitpet-yellow text-fitpet-purple px-4 py-1 rounded-full text-sm font-bold shadow-md">
          {plan.popularLabel}
        </div>}

      <div className="mb-6">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${plan.highlight ? 'bg-fitpet-purple text-white' : 'bg-white text-gray-600 shadow-sm'}`}>
          <Icon size={24} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          {plan.title}
        </h3>
        {plan.subtitle && <p className="text-base font-semibold text-fitpet-purple mb-3">
            {plan.subtitle}
          </p>}
        <p className="text-sm text-gray-600 mb-4 min-h-[40px]">
          {plan.description}
        </p>
        <div className="flex flex-col mb-1">
          <div className="flex items-baseline">
            <span className="text-4xl font-bold text-gray-900">
              {plan.price}
            </span>
            <span className="text-gray-500 font-medium ml-1">
              {plan.suffix}
            </span>
          </div>
          {plan.duration && <div className="flex items-center text-sm text-gray-500 mt-1">
                <Clock className="w-3 h-3 mr-1" />
                {plan.duration}
             </div>}
        </div>
        <p className="text-xs font-semibold text-fitpet-purple mt-2 bg-purple-50 inline-block px-2 py-1 rounded">
          {plan.audience}
        </p>
      </div>

      <div className="flex-grow">
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, idx) => <li key={idx} className="flex items-start">
              <Check className="mr-3 mt-0.5 flex-shrink-0 text-green-500" size={18} />
              <span className="text-gray-700 text-sm">
                {feature}
              </span>
            </li>)}
        </ul>
      </div>

      {/* Unit Selector for Sessão Avulsa */}
      {plan.title === "Sessão Avulsa" && <div className="mb-6 bg-blue-50/50 p-4 rounded-xl border border-blue-100 shadow-sm">
          <p className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <MapPin className="text-blue-600 w-4 h-4" />
            Selecione a unidade para agendar:
          </p>
          <div className="flex flex-col gap-3">
            <button onClick={() => setSelectedUnit('piracicaba')} className={`relative p-3 rounded-lg border-2 text-left transition-all duration-200 group ${selectedUnit === 'piracicaba' ? 'bg-blue-600 border-blue-600 text-white shadow-md transform scale-[1.02]' : 'bg-white border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50'}`}>
              <span className="font-bold block text-sm">Matriz Piracicaba/SP</span>
              {selectedUnit === 'piracicaba' && <span className="absolute right-3 top-3 bg-white/20 rounded-full p-0.5"><Check size={14} className="text-white" /></span>}
            </button>
            <button onClick={() => setSelectedUnit('americana')} className={`relative p-3 rounded-lg border-2 text-left transition-all duration-200 group ${selectedUnit === 'americana' ? 'bg-blue-600 border-blue-600 text-white shadow-md transform scale-[1.02]' : 'bg-white border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50'}`}>
              <span className="font-bold block text-sm">Unidade Americana/SP</span>
              {selectedUnit === 'americana' && <span className="absolute right-3 top-3 bg-white/20 rounded-full p-0.5"><Check size={14} className="text-white" /></span>}
            </button>
          </div>
        </div>}

      {/* City Selector for Sessão a Domicílio */}
      {plan.title === "Sessão a Domicílio" && <div className="mb-6 bg-gray-100/50 p-4 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <MapPin className="text-gray-600 w-4 h-4" />
            Selecione a cidade para agendar:
          </p>
          <div className="flex flex-col gap-3">
            <button onClick={() => setSelectedCity('piracicaba')} className={`relative p-3 rounded-lg border-2 text-left transition-all duration-200 group ${selectedCity === 'piracicaba' ? 'bg-gray-800 border-gray-800 text-white shadow-md transform scale-[1.02]' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50'}`}>
              <span className="font-bold block text-sm">Piracicaba/SP</span>
              {selectedCity === 'piracicaba' && <span className="absolute right-3 top-3 bg-white/20 rounded-full p-0.5"><Check size={14} className="text-white" /></span>}
            </button>
            <button onClick={() => setSelectedCity('americana')} className={`relative p-3 rounded-lg border-2 text-left transition-all duration-200 group ${selectedCity === 'americana' ? 'bg-gray-800 border-gray-800 text-white shadow-md transform scale-[1.02]' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-400 hover:bg-gray-50'}`}>
              <span className="font-bold block text-sm">Americana/SP</span>
              {selectedCity === 'americana' && <span className="absolute right-3 top-3 bg-white/20 rounded-full p-0.5"><Check size={14} className="text-white" /></span>}
            </button>
          </div>
        </div>}

      {/* Render Buttons based on type */}
      {plan.title === "Sessão Avulsa" ? (
         <div className="mt-auto w-full">
            <Button onClick={handleAvulsaClick} disabled={!selectedUnit} className={`w-full rounded-lg py-6 font-bold shadow-sm transition-all duration-200 
                    ${!selectedUnit ? 'bg-gray-200 text-gray-400 cursor-not-allowed hover:bg-gray-200 border-gray-200' : `${plan.btnColor} text-white hover:scale-[1.02] active:scale-[0.98]`}`}>
                {selectedUnit ? plan.cta : "Selecione uma unidade"}
            </Button>
            {!selectedUnit && <p className="text-xs text-center text-gray-500 mt-2 font-medium animate-pulse">
                    * Selecione uma unidade acima para habilitar o agendamento
                </p>}
         </div>
      ) : plan.title === "Sessão a Domicílio" ? (
        <div className="mt-auto w-full">
           <Button onClick={handleDomicilioClick} disabled={!selectedCity} className={`w-full rounded-lg py-6 font-bold shadow-sm transition-all duration-200 
                   ${!selectedCity ? 'bg-gray-200 text-gray-400 cursor-not-allowed hover:bg-gray-200 border-gray-200' : `${plan.btnColor} text-white hover:scale-[1.02] active:scale-[0.98]`}`}>
               {selectedCity ? plan.cta : "Selecione uma cidade"}
           </Button>
           {!selectedCity && <p className="text-xs text-center text-gray-500 mt-2 font-medium animate-pulse">
                   * Selecione uma cidade acima para habilitar o agendamento
               </p>}
        </div>
      ) : (
        <Button onClick={handleSubscriptionClick} className={`w-full rounded-lg py-6 font-bold shadow-sm transition-all duration-200 ${plan.btnColor} text-white mt-auto`}>
          {plan.cta}
        </Button>
      )}
    </motion.div>;
};

const Plans = () => {
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const sessionPlans = [{
    icon: Activity,
    title: "Sessão Avulsa",
    price: "R$ 180",
    suffix: "/sessão",
    duration: "Duração: 60 minutos",
    description: "Atendimento individualizado para casos que não se enquadram nos planos de assinatura ou que demandam abordagem clínica pontual.",
    audience: "Indicada para: Animais paralisados, casos neurológicos complexos, fase inicial de reabilitação e atendimentos pontuais, intercorrências ou reavaliações.",
    features: ["Avaliação física e funcional completa", "Fisioterapia, acupuntura e/ou ozonioterapia, conforme indicação clínica", "Agendamento avulso, sem fidelidade", "Relatório detalhado da sessão no portal do tutor", "Validade: 30 dias após a compra"],
    highlight: false,
    color: "bg-blue-50 border-blue-200",
    btnColor: "bg-blue-600 hover:bg-blue-700",
    cta: "AGENDAR AVULSO"
  }, {
    icon: Home,
    title: "Sessão a Domicílio",
    price: "R$ 280",
    suffix: "/visita",
    description: "Atendimento exclusivo no conforto do seu lar, ideal para pets com dificuldade de locomoção ou tutores com rotina corrida.",
    audience: "Indicado para: Pets não transportáveis, tutores com dificuldade de locomoção, ou preferência por tratamento em casa.",
    features: ["Atendimento completo no ambiente do seu pet", "Menor estresse para o animal e maior conforto", "Avaliação ergonômica do ambiente domiciliar", "Equipamentos portáteis de fisioterapia e acupuntura", "Taxa de deslocamento inclusa (raio de 15km)", "Validade: 30 dias após a compra"],
    highlight: false,
    color: "bg-gray-50 border-gray-200",
    btnColor: "bg-gray-800 hover:bg-gray-900",
    cta: "Solicitar Home Care"
  }];

  const subscriptionPlans = [{
    icon: Star,
    title: "Plano Reabilita Pet",
    subtitle: "Fisioterapia & Acupuntura",
    price: "R$ 397",
    suffix: "/mês",
    description: "Plano voltado ao controle da dor, fortalecimento muscular e recuperação funcional.",
    audience: "Indicado para: Dores crônicas, pós-operatórios e doenças ortopédicas",
    features: ["Acesso total a estrutura da academia", "Treino em solo, esteira aquática ou natação", "Recursos analgésicos (laser, eletro, acupuntura e mais)", "1 check-in por dia - sessões de 30min/cada", "3 agendamentos simultâneos conforme disponibilidade no portal", "Fidelidade 12 meses – assinatura recorrente", "Não compromete o limite do cartão de crédito", "30 dias de trancamento* (ano)"],
    highlight: true,
    popularLabel: "Mais Recomendado",
    color: "bg-white border-fitpet-purple shadow-xl",
    btnColor: "bg-fitpet-purple hover:bg-fitpet-purple-dark",
    cta: "Iniciar Reabilitação",
    directLink: "https://buy.stripe.com/3cI5kEbeQdki5kNguTgrS0H",
    detailsLink: "https://drive.google.com/file/d/1lBR-4kHVKhBGncSPGK1rIXYiLYrmbRFR/view?usp=sharing"
  }, {
    icon: Award,
    title: "Plano Academia Pet",
    subtitle: "Emagrecimento & Condicionamento",
    price: "R$ 297",
    suffix: "/mês",
    description: "Programa de condicionamento físico para controle de peso, fortalecimento muscular e prevenção de lesões.",
    audience: "Indicado para: Obesidade, perda de peso, condicionamento físico, fortalecimento e prevenção de doenças.",
    features: ["Acesso total a estrutura da academia", "Treino em solo, esteira aquática ou natação", "1 check-in por dia - sessões de 30min/cada", "3 agendamentos simultâneos conforme disponibilidade no portal", "Fidelidade 12 meses – assinatura recorrente", "Não compromete o limite do cartão de crédito", "30 dias de trancamento* (ano)", "BÔNUS: inclui o Plano Black Nutri (de R$129,90/mês por R$0,00)"],
    highlight: false,
    color: "bg-green-50 border-green-200",
    btnColor: "bg-green-600 hover:bg-green-700",
    cta: "Matricular na Academia",
    directLink: "https://buy.stripe.com/cNi00k3Moeom4gJ0vVgrS0z",
    detailsLink: "https://drive.google.com/file/d/14rHksoY9jBJVZBzJ-jT3v0fwKwGrTwYQ/view?usp=sharing"
  }, {
    icon: Heart,
    title: "Plano Longevidade Pet",
    subtitle: "Combo Completo",
    price: "R$ 497",
    suffix: "/mês",
    description: "Acompanhamento completo e multidisciplinar para pets idosos, promovendo qualidade de vida, controle da dor e acompanhamento nutricional completo.",
    audience: "Indicado para: Pets idosos (sênior) e pacientes com doenças crônicas (artrose, displasia, mielopatia).",
    features: ["Todos os benefícios dos Planos Reabilita e Academia Pet", "Gerenciamento multimodal da dor", "1 check-in por dia - sessões de 30min/cada", "3 agendamentos simultâneos conforme disponibilidade no portal", "Fidelidade 12 meses – assinatura recorrente", "Não compromete o limite do cartão de crédito", "30 dias de trancamento* (ano)", "Acompanhamento Nutricional Completo (Plano Black Nutri Incluso)"],
    highlight: false,
    color: "bg-orange-50 border-orange-200",
    btnColor: "bg-orange-600 hover:bg-orange-700",
    cta: "Cuidar do meu Sênior",
    directLink: "https://buy.stripe.com/eVqaEYer20xw3cF3I7grS0M", // Updated Stripe link for Longevidade Pet
    detailsLink: "https://drive.google.com/file/d/1SAHnMMoA_xPyCmUtsn3jliDCvsKM9ZFC/view?usp=sharing"
  }];

  // New Monthly Plan data added to logic as requested (though not directly used here, it's part of the overall plan comparison)
  const monthlyPlanData = {
    title: "Plano Mensal",
    price: "R$ 699",
    suffix: "/mês",
    description: "Liberdade total. Sem fidelidade.",
    features: [
      "Treino em solo, esteira aquática ou natação",
      "Recursos analgésicos (laser, eletro, acupuntura e mais)",
      "Acompanhamento Nutricional",
      "1 check-in por dia - sessões de 30min/cada",
      "3 agendamentos simultâneos conforme disponibilidade no portal",
      "Mensal (sem fidelidade)"
    ],
    highlight: false,
    link: "https://buy.stripe.com/6oUaEYgzadkibJbdiHgrS0I"
  };

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setIsComparisonOpen(true);
  };

  return <section id="planos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        
        {/* TOP SECTION: Session Plans */}
        <div className="mb-24 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {sessionPlans.map((plan, index) => <PlanCard key={plan.title} plan={plan} index={index} onSelect={handleSelectPlan} />)}
        </div>

        {/* MIDDLE SECTION: Header */}
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Planos de assinatura</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">Cada pet é único! Agende uma avaliação e descubra o plano perfeito para a saúde do seu pet.</p>
        </motion.div>

        {/* BOTTOM SECTION: Subscription Plans */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {subscriptionPlans.map((plan, index) => <PlanCard key={plan.title} plan={plan} index={index} onSelect={handleSelectPlan} />)}
        </div>

        {/* DETAILS SECTION: Plan Documents */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
             <div className="flex items-center justify-center mb-8">
                <FileText className="w-8 h-8 text-fitpet-purple mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Benefício de Coparticipação dos Planos</h3>
             </div>
             <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">Confira os documentos completos com todos os detalhes e coparticipação de cada plano de assinatura recorrente. </p>
             
             <div className="grid md:grid-cols-3 gap-4">
               {/* Reabilita Pet Link */}
               <a href={subscriptionPlans[0].detailsLink} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 rounded-xl border border-gray-100 bg-gray-50 hover:bg-purple-50 hover:border-fitpet-purple/30 transition-all group text-center">
                 <Star className="w-8 h-8 text-gray-400 group-hover:text-fitpet-purple mb-3 transition-colors" />
                 <span className="font-semibold text-gray-900 mb-1">Reabilita Pet</span>
                 <span className="text-xs text-fitpet-purple flex items-center mt-2 font-medium">
                   Ver documento <ExternalLink className="w-3 h-3 ml-1" />
                 </span>
               </a>

               {/* Academia Pet Link */}
               <a href={subscriptionPlans[1].detailsLink} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 rounded-xl border border-gray-100 bg-gray-50 hover:bg-green-50 hover:border-green-300 transition-all group text-center">
                 <Award className="w-8 h-8 text-gray-400 group-hover:text-green-600 mb-3 transition-colors" />
                 <span className="font-semibold text-gray-900 mb-1">Academia Pet</span>
                 <span className="text-xs text-green-600 flex items-center mt-2 font-medium">
                   Ver documento <ExternalLink className="w-3 h-3 ml-1" />
                 </span>
               </a>

               {/* Longevidade Pet Link */}
               <a href={subscriptionPlans[2].detailsLink} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 rounded-xl border border-gray-100 bg-gray-50 hover:bg-orange-50 hover:border-orange-300 transition-all group text-center">
                 <Heart className="w-8 h-8 text-gray-400 group-hover:text-orange-600 mb-3 transition-colors" />
                 <span className="font-semibold text-gray-900 mb-1">Longevidade Pet</span>
                 <span className="text-xs text-orange-600 flex items-center mt-2 font-medium">
                   Ver documento <ExternalLink className="w-3 h-3 ml-1" />
                 </span>
               </a>
             </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <motion.div initial={{
      opacity: 0,
      scale: 0.8
    }} animate={{
      opacity: 1,
      scale: 1
    }} transition={{
      duration: 0.5,
      delay: 1
    }} className="fixed bottom-8 right-8 z-50">
        <a href="https://wa.me/5519999631323?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20tirar%20d%C3%BAvidas%20sobre%20os%20planos." target="_blank" rel="noopener noreferrer">
             <Button className="rounded-full h-14 px-6 bg-[#25D366] hover:bg-[#128C7E] text-white shadow-lg border-2 border-white/20 flex items-center gap-3 transition-all duration-300 hover:scale-105">
                <MessageCircle className="w-6 h-6" />
                <span className="font-bold text-lg hidden md:inline">Fale conosco no WhatsApp</span>
                <span className="font-bold text-lg md:hidden">WhatsApp</span>
             </Button>
        </a>
      </motion.div>

      {/* Monthly Plan Comparison Modal */}
      <MonthlyPlanComparison 
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        selectedPlan={selectedPlan}
      />
    </section>;
};
export default Plans;