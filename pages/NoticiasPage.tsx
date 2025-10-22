
import React from 'react';
import { noticias } from '../constants';

const NoticiasPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">Noticias y Comunicados</h1>
        <p className="mt-2 text-lg text-gray-600">Mantente al día con los últimos anuncios y recordatorios del curso.</p>
      </div>
      <div className="max-w-3xl mx-auto space-y-6">
        {noticias.map((noticia) => (
          <div key={noticia.id} className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-sm text-gray-500 mb-2">{noticia.date}</p>
            <h2 className="text-2xl font-bold font-serif text-brand-dark mb-3">{noticia.title}</h2>
            <p className="text-gray-700">{noticia.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NoticiasPage;
