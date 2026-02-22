import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Salad, Leaf, Smile } from 'lucide-react';

import Plans from '@/components/Plans';
import NutritionService from '@/components/NutritionService';
import IntegrativaSection from '@/components/IntegrativaSection';
import OdontoSection from '@/components/OdontoSection';

const PrecosPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('reabi');

  useEffect(() => {
    if (category) {
      if (['reabi', 'nutricao', 'integrativa', 'odonto'].includes(category)) {
        setActiveTab(category);
      } else {
        // Fallback if invalid category
        setActiveTab('reabi');
      }
    } else {
      setActiveTab('reabi');
    }
  }, [category]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    navigate(`/precos/${tab}`);
  };

  const tabs = [
    { id: 'reabi', label: 'Reabilitação & Fitness', icon: Activity, color: 'text-fitpet-purple' },
    { id: 'nutricao', label: 'Nutrição', icon: Salad, color: 'text-green-600' },
    { id: 'integrativa', label: 'Integrativa', icon: Leaf, color: 'text-teal-600' },
    { id: 'odonto', label: 'Odontologia', icon: Smile, color: 'text-blue-600' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'reabi':
        return <Plans />;
      case 'nutricao':
        return <NutritionService />;
      case 'integrativa':
        return <IntegrativaSection />;
      case 'odonto':
        return <OdontoSection />;
      default:
        return <Plans />;
    }
  };

  return (
    <>
      <Helmet>
        <title>Preços e Serviços | FitPet</title>
        <meta name="description" content="Confira nossa tabela de preços para fisioterapia, acupuntura, natação, nutrição, medicina integrativa e odontologia veterinária." />
      </Helmet>

      <div className="pt-20 min-h-screen bg-gray-50">
        
        {/* Page Header */}
        <div className="bg-white border-b border-gray-100 pb-4 pt-8 shadow-sm relative z-20">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">
              Tabela de Preços e Serviços
            </h1>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`
                      relative flex items-center gap-2 px-4 py-3 md:px-6 md:py-4 rounded-xl font-bold text-sm md:text-base transition-all duration-300
                      ${isActive 
                        ? 'bg-gray-900 text-white shadow-lg scale-105' 
                        : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-900 border border-gray-200'
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 md:w-5 md:h-5 ${isActive ? 'text-fitpet-yellow' : tab.color}`} />
                    {tab.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-transparent"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
};

export default PrecosPage;