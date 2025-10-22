
import React from 'react';
import { recursos } from '../constants';
import Icon from '../components/Icon';

const RecursosPage: React.FC = () => {
  const getIconForType = (type: string) => {
    switch (type) {
      case 'diapositiva': return 'atom';
      case 'simulacion': return 'atom';
      case 'lectura': return 'book';
      case 'guia': return 'book';
      default: return 'academic';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">Recursos</h1>
        <p className="mt-2 text-lg text-gray-600">Material de apoyo para complementar tu aprendizaje.</p>
      </div>
      <div className="max-w-4xl mx-auto space-y-4">
        {recursos.map((recurso) => (
          <a 
            key={recurso.id} 
            href={recurso.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="block bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:bg-gray-50 transition-all duration-300"
          >
            <div className="flex items-start space-x-4">
              <span className="p-3 bg-brand-light rounded-full">
                <Icon name={getIconForType(recurso.type)} className="h-6 w-6 text-brand-primary" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-brand-dark">{recurso.title}</h3>
                <p className="text-gray-600 mt-1">{recurso.description}</p>
                <span className="mt-3 inline-flex items-center text-sm font-semibold text-brand-secondary group">
                  Acceder al recurso
                  <Icon name="arrowRight" className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RecursosPage;
