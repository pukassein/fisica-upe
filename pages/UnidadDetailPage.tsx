
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { unidades } from '../constants';
import Icon from '../components/Icon';

const UnidadDetailPage: React.FC = () => {
  const { unidadId } = useParams<{ unidadId: string }>();
  const unidad = unidades.find(u => u.id === unidadId);

  if (!unidad) {
    return (
      <div className="text-center py-10">
        <h1 className="text-2xl font-bold">Unidad no encontrada</h1>
        <Link to="/unidades" className="text-brand-secondary hover:underline mt-4 inline-block">
          Volver a todas las unidades
        </Link>
      </div>
    );
  }

  const Section: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className = '' }) => (
    <div className={`bg-white p-6 rounded-lg shadow-md ${className}`}>
      <h3 className="text-xl font-serif font-bold text-brand-dark mb-4 border-b-2 border-brand-light pb-2">{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="bg-gray-100 p-4 sm:p-6 md:p-8 rounded-lg space-y-8">
      <header>
        <Link to="/unidades" className="text-sm text-brand-secondary hover:underline inline-flex items-center mb-4">
          <Icon name="arrowRight" className="h-4 w-4 mr-2 transform rotate-180" />
          Volver a Unidades
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">{unidad.title}</h1>
        <p className="mt-2 text-lg text-gray-600">{unidad.description}</p>
      </header>

      {['1', '2', '3', '4', '5', '6'].includes(unidad.id) ? (
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md">
            {unidad.content}
        </div>
      ) : (
         <div className="grid md:grid-cols-2 gap-8">
            <Section title="Contenido Temático">
              {unidad.content}
            </Section>
            <Section title="Objetivos de Aprendizaje">
              <ul className="space-y-2 list-disc list-inside text-gray-700">
                {unidad.goals.map((goal, index) => <li key={index}>{goal}</li>)}
              </ul>
            </Section>
         </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        <Section title="Actividades">
           <ul className="space-y-2 list-disc list-inside text-gray-700">
            {unidad.activities.map((activity, index) => <li key={index}>{activity}</li>)}
          </ul>
        </Section>
        <Section title="Recursos">
           <ul className="space-y-2 list-disc list-inside text-gray-700">
            {unidad.resources.map((resource, index) => <li key={index}>{resource}</li>)}
          </ul>
        </Section>
      </div>

    </div>
  );
};

export default UnidadDetailPage;