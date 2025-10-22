
import React from 'react';
import Card from '../components/Card';
import { actividades } from '../constants';

const ActividadesPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">Actividades</h1>
        <p className="mt-2 text-lg text-gray-600">Ejercicios prácticos, proyectos y portafolios para aplicar lo aprendido.</p>
      </div>
      <div className="max-w-4xl mx-auto grid md:grid-cols-1 gap-6">
        {actividades.map((actividad) => (
          <Card
            key={actividad.id}
            title={actividad.title}
            description={actividad.description}
            iconName="academic"
            linkTo={actividad.link}
            linkText={actividad.link ? 'Ir a la actividad' : undefined}
          />
        ))}
      </div>
    </div>
  );
};

export default ActividadesPage;
