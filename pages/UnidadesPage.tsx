
import React from 'react';
import Card from '../components/Card';
import { unidades } from '../constants';

const UnidadesPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">Unidades de Aprendizaje</h1>
        <p className="mt-2 text-lg text-gray-600">Explora el contenido del curso organizado por unidades temáticas.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {unidades.map((unidad) => (
          <Card
            key={unidad.id}
            title={unidad.title}
            description={unidad.description}
            linkTo={`/unidades/${unidad.id}`}
            linkText="Ir a la unidad"
            iconName="book"
          />
        ))}
      </div>
    </div>
  );
};

export default UnidadesPage;
