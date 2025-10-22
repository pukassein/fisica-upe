
import React from 'react';
import Card from '../components/Card';
import { evaluaciones } from '../constants';

const EvaluacionesPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">Evaluaciones</h1>
        <p className="mt-2 text-lg text-gray-600">Criterios, rúbricas y enlaces para las evaluaciones del curso.</p>
      </div>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        {evaluaciones.map((evaluacion) => (
          <Card
            key={evaluacion.id}
            title={evaluacion.title}
            description={evaluacion.description}
            iconName="check"
            linkTo={evaluacion.link}
            linkText={evaluacion.link ? 'Acceder ahora' : undefined}
          />
        ))}
      </div>
    </div>
  );
};

export default EvaluacionesPage;
