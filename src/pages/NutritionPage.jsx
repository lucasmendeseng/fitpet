import React from 'react';
import { Helmet } from 'react-helmet';
import NutritionService from '@/components/NutritionService';

const NutritionPage = () => {
  return (
    <>
      <Helmet>
        <title>Nutrição Veterinária Especializada | FitPet</title>
        <meta name="description" content="Planos de alimentação natural personalizados para cães. Dietas cruas ou cozidas elaboradas por veterinários nutrólogos. Agende sua consulta!" />
      </Helmet>
      
      {/* 
         Since the NutritionService component contains its own Hero and full-page layout structure,
         we render it directly here.
      */}
      <NutritionService />
    </>
  );
};

export default NutritionPage;