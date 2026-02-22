import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { MapPin, Phone, Calendar, Navigation, Building2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';

// Haversine formula to calculate distance in km
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
};

const deg2rad = (deg) => {
  return deg * (Math.PI / 180);
};

const UnitsPage = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [closestUnitId, setClosestUnitId] = useState(null);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const units = [
    {
      id: 1,
      name: 'FitPet Matriz',
      address: 'Av. Pres. Kennedy, 840 - Nova Piracicaba, Piracicaba - SP, 13405-011',
      phone: '(19) 99963-1323',
      lat: -22.7184, // Approximate coords for Nova Piracicaba
      lon: -47.6642,
      image: 'https://horizons-cdn.hostinger.com/c0cf76be-be99-4186-b428-3a7604ca7c84/f23a9d6df0991ce2049c7e03442b81d1.jpg', // Updated image
      state: 'SP',
      city: 'Piracicaba',
      mapLink: 'https://www.openstreetmap.org/search?query=Av.+Pres.+Kennedy%2C+840+-+Nova+Piracicaba%2C+Piracicaba',
      scheduleLink: 'https://app.wellpethub.com.br/agenda/fitpetmatriz?serv=avalia%C3%A7%C3%A3o-1' // New schedule link
    },
    {
      id: 2,
      name: 'FitPet Americana',
      address: 'R. Germano Giusti, 26 - Jardim Paulista, Americana - SP, 13468-276',
      phone: '(19) 99963-1323',
      lat: -22.7394, // Approximate coords for Jardim Paulista, Americana
      lon: -47.3311,
      image: 'https://horizons-cdn.hostinger.com/c0cf76be-be99-4186-b428-3a7604ca7c84/05a47aaa41c4670707f3a55ac879f338.jpg', // Updated image for Americana
      state: 'SP',
      city: 'Americana',
      mapLink: 'https://www.openstreetmap.org/search?query=R.+Germano+Giusti%2C+26+-+Jardim+Paulista%2C+Americana',
      scheduleLink: 'https://app.wellpethub.com.br/agenda/fitpetamericana?serv=avalia%C3%A7%C3%A3o' // Updated schedule link for Americana
    }
  ];

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lon: longitude });
          
          // Find closest unit
          let minDistance = Infinity;
          let closestId = null;
          
          units.forEach(unit => {
            const distance = calculateDistance(latitude, longitude, unit.lat, unit.lon);
            if (distance < minDistance) {
              minDistance = distance;
              closestId = unit.id;
            }
          });
          
          setClosestUnitId(closestId);
          
          toast({
             title: "Localização detectada",
             description: `Encontramos a unidade mais próxima de você!`,
          });
        },
        (error) => {
          console.error("Error getting location", error);
          // Fallback or silent fail
        }
      );
    }
  }, []);

  const handleScheduleClick = (unitName, scheduleLink) => {
    toast({
      title: `Agendar em ${unitName}`,
      description: "Redirecionando para o sistema de agendamento...",
    });
    // Open in new tab
    window.open(scheduleLink, '_blank', 'noopener noreferrer');
  };

  const handleFilterClear = () => {
    setSelectedState('');
    setSelectedCity('');
  };

  const filteredUnits = units.filter(unit => {
    if (selectedState && unit.state !== selectedState) return false;
    if (selectedCity && unit.city !== selectedCity) return false;
    return true;
  });

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Nossas Unidades - FitPet</title>
        <meta name="description" content="Encontre a unidade FitPet mais próxima de você. Estrutura completa para reabilitação animal em Piracicaba e Americana." />
      </Helmet>

      {/* Header Section */}
      <div className="container mx-auto px-4 mb-12">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="text-fitpet-purple w-8 h-8" />
              <h1 className="text-3xl font-bold text-fitpet-purple">Nossas Unidades</h1>
            </div>
            <p className="text-gray-600">Encontre a FitPet mais perto de você.</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <select 
                className="p-2.5 border border-gray-200 rounded-md text-sm bg-white min-w-[180px] focus:ring-2 focus:ring-fitpet-purple focus:border-transparent outline-none"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
            >
              <option value="">Selecione um Estado</option>
              <option value="SP">São Paulo</option>
            </select>

            <select 
                className="p-2.5 border border-gray-200 rounded-md text-sm bg-white min-w-[180px] focus:ring-2 focus:ring-fitpet-purple focus:border-transparent outline-none"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value="">Selecione uma Cidade</option>
              <option value="Piracicaba">Piracicaba</option>
              <option value="Americana">Americana</option>
            </select>

            <Button 
                variant="outline" 
                onClick={handleFilterClear}
                className="text-gray-600 border-gray-200 hover:bg-gray-50"
            >
                Limpar Filtros
            </Button>
          </div>
        </div>
      </div>

      {/* Units List */}
      <div className="container mx-auto px-4 space-y-8">
        {filteredUnits.map((unit) => {
          const isClosest = unit.id === closestUnitId;
          return (
            <motion.div 
                key={unit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white rounded-2xl shadow-sm overflow-hidden border-2 flex flex-col md:flex-row ${
                    isClosest ? 'border-fitpet-yellow ring-2 ring-fitpet-yellow/20' : 'border-transparent hover:border-gray-200'
                }`}
            >
                {/* Image Section */}
                <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                    <img 
                        src={unit.image} 
                        alt={unit.name} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent md:hidden" />
                </div>

                {/* Content Section */}
                <div className="flex-1 p-8 flex flex-col justify-between">
                    <div>
                        {isClosest && (
                            <div className="inline-flex items-center gap-2 bg-[#FFE8D6] text-[#7C2D12] px-4 py-1.5 rounded-full text-sm font-bold mb-4 animate-in fade-in slide-in-from-left-4">
                                <Navigation size={14} className="fill-current" />
                                Unidade mais próxima
                            </div>
                        )}
                        
                        <h2 className="text-2xl font-bold text-fitpet-purple mb-6">{unit.name}</h2>
                        
                        <div className="space-y-4 mb-8">
                            <div className="flex items-start gap-3">
                                <MapPin className="text-blue-500 mt-1 shrink-0" size={20} />
                                <span className="text-gray-600 text-lg">{unit.address}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="text-blue-500 shrink-0" size={20} />
                                <span className="text-gray-600 text-lg">{unit.phone}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                        {/* Modified schedule button to use the unit's specific scheduleLink */}
                        <Button 
                            onClick={() => handleScheduleClick(unit.name, unit.scheduleLink)}
                            className="bg-fitpet-yellow hover:bg-yellow-400 text-fitpet-purple font-bold h-12 text-base flex-1"
                        >
                            <Calendar className="mr-2 h-5 w-5" />
                            Agendar Horário
                        </Button>
                        
                        <a 
                            href={unit.mapLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex-1"
                        >
                            <Button 
                                variant="outline" 
                                className="w-full h-12 text-base border-gray-200 text-gray-700 hover:bg-gray-50"
                            >
                                <Send className="mr-2 h-5 w-5" />
                                Ver Rota no Mapa
                            </Button>
                        </a>
                    </div>
                </div>
            </motion.div>
          );
        })}

        {filteredUnits.length === 0 && (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Nenhuma unidade encontrada com os filtros selecionados.</p>
                <Button 
                    variant="link" 
                    onClick={handleFilterClear}
                    className="text-fitpet-purple font-bold mt-2"
                >
                    Limpar Filtros
                </Button>
            </div>
        )}
      </div>
    </div>
  );
};

export default UnitsPage;