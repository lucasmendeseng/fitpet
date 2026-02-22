import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Check, X, Zap, Calendar, Unlock } from 'lucide-react';
import { motion } from 'framer-motion';

const MonthlyPlanComparison = ({ isOpen, onClose, selectedPlan }) => {
  if (!selectedPlan) return null;

  const monthlyPlan = {
    title: "Plano Mensal",
    price: "R$ 699",
    suffix: "/mês",
    description: "Liberdade total para cuidar do seu pet sem amarras.",
    features: [
      "Treino em solo, esteira aquática ou natação",
      "Recursos analgésicos (laser, eletro, acupuntura e mais)",
      "Acompanhamento Nutricional",
      "1 check-in por dia - sessões de 30min/cada",
      "3 agendamentos simultâneos conforme disponibilidade no portal",
      "Mensal (sem fidelidade)"
    ],
    link: "https://buy.stripe.com/6oUaEYgzadkibJbdiHgrS0I",
    color: "bg-white",
    borderColor: "border-gray-200",
    textColor: "text-gray-900"
  };

  const handleSelectedPlanClick = () => {
    if (selectedPlan.directLink) {
        window.open(selectedPlan.directLink, '_blank');
    } else {
        // Fallback to WhatsApp if no direct link (e.g. for custom inquiries)
        const text = `Olá, tenho interesse no plano ${selectedPlan.title}`;
        window.open(`https://api.whatsapp.com/send?phone=5519999631323&text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  const handleMonthlyPlanClick = () => {
    window.open(monthlyPlan.link, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-[95vw] md:w-full p-0 gap-0 overflow-hidden bg-transparent border-none shadow-none max-h-[95vh] flex flex-col">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh]">
          {/* Header Section - Fixed at top */}
          <div className="bg-fitpet-purple p-4 md:p-6 text-center flex-shrink-0 z-10 relative">
            <DialogHeader>
              <DialogTitle className="text-xl md:text-3xl font-bold text-white mb-2 leading-tight">
                Compare e Escolha
              </DialogTitle>
              <DialogDescription className="text-purple-100 text-sm md:text-base">
                Veja as diferenças entre o plano anual com desconto e a liberdade do plano mensal.
              </DialogDescription>
            </DialogHeader>
          </div>
          
          {/* Scrollable Content Area */}
          <div className="overflow-y-auto overflow-x-hidden custom-scrollbar bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
              
              {/* Selected Plan (Left/Top) */}
              <div className="p-4 sm:p-6 md:p-8 bg-gray-50/50 flex flex-col h-full relative group">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fitpet-purple to-purple-600"></div>
                 
                 <div className="mb-5 md:mb-6">
                   <div className="inline-flex items-center px-2 py-1 md:px-3 md:py-1 rounded-full bg-purple-100 text-fitpet-purple text-[10px] md:text-xs font-bold mb-3 uppercase tracking-wider">
                      Plano Selecionado
                   </div>
                   <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">{selectedPlan.title}</h3>
                   <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-3xl md:text-4xl font-bold text-fitpet-purple">{selectedPlan.price}</span>
                      <span className="text-sm md:text-base text-gray-500 font-medium">{selectedPlan.suffix}</span>
                   </div>
                   <p className="text-sm text-gray-600 mb-4 leading-relaxed">{selectedPlan.description}</p>
                   <div className="flex items-center gap-2 text-xs md:text-sm font-semibold text-green-600 bg-green-50 p-2.5 md:p-3 rounded-lg border border-green-100">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span>Fidelidade: 12 meses (Melhor Preço)</span>
                   </div>
                 </div>
                 
                 <ul className="space-y-3 mb-6 flex-grow">
                    {selectedPlan.features.slice(0, 5).map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                          <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                    {selectedPlan.features.length > 5 && (
                      <li className="flex items-start gap-3 text-xs md:text-sm text-gray-500 italic pl-7 md:pl-8">
                          + outros benefícios exclusivos
                      </li>
                    )}
                 </ul>

                 <Button 
                  onClick={handleSelectedPlanClick}
                  className="w-full py-6 md:py-6 min-h-[50px] md:min-h-[56px] text-base md:text-lg font-bold bg-fitpet-purple hover:bg-fitpet-purple-dark text-white shadow-lg shadow-purple-200 transition-all hover:scale-[1.02] mt-auto whitespace-normal h-auto"
                 >
                   Escolher Plano Anual
                 </Button>
              </div>

              {/* Monthly Plan (Right/Bottom) */}
              <div className="p-4 sm:p-6 md:p-8 bg-white flex flex-col h-full relative overflow-hidden">
                 {/* Decorative background element */}
                 <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-yellow-400/10 rounded-bl-full -mr-8 -mt-8 md:-mr-10 md:-mt-10 pointer-events-none"></div>
                 
                 <div className="mb-5 md:mb-6 relative z-10">
                   <div className="inline-flex items-center px-2 py-1 md:px-3 md:py-1 rounded-full bg-yellow-100 text-yellow-800 text-[10px] md:text-xs font-bold mb-3 uppercase tracking-wider gap-1">
                      <Unlock className="w-3 h-3" />
                      Sem Fidelidade
                   </div>
                   <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">{monthlyPlan.title}</h3>
                   <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-3xl md:text-4xl font-bold text-gray-900">{monthlyPlan.price}</span>
                      <span className="text-sm md:text-base text-gray-500 font-medium">{monthlyPlan.suffix}</span>
                   </div>
                   <p className="text-sm text-gray-600 mb-4 leading-relaxed">{monthlyPlan.description}</p>
                   <div className="flex items-center gap-2 text-xs md:text-sm font-semibold text-blue-600 bg-blue-50 p-2.5 md:p-3 rounded-lg border border-blue-100">
                      <Zap className="w-4 h-4 flex-shrink-0" />
                      <span>Cancele quando quiser</span>
                   </div>
                 </div>

                 <ul className="space-y-3 mb-6 flex-grow relative z-10">
                    {monthlyPlan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                          <Check className="w-4 h-4 md:w-5 md:h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                          <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                 </ul>

                 <Button 
                  onClick={handleMonthlyPlanClick}
                  className="w-full py-6 md:py-6 min-h-[50px] md:min-h-[56px] text-base md:text-lg font-bold bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-50 transition-all hover:scale-[1.02] relative z-10 mt-auto whitespace-normal h-auto"
                 >
                   Escolher Plano Mensal
                 </Button>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 p-3 md:p-4 text-center border-t border-gray-100 flex-shrink-0 z-10">
            <p className="text-[10px] md:text-xs text-gray-500 leading-tight px-2">
                * Valores sujeitos a alteração. Leia atentamente os termos de cada plano antes da contratação.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MonthlyPlanComparison;