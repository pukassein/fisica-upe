
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

const HomePage: React.FC = () => {

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center bg-brand-light p-10 rounded-lg">
        <h1 className="text-4xl md:text-5xl font-bold font-serif text-brand-dark mb-4">
          Bienvenido al Portal del Alumno
        </h1>
        <p className="text-lg md:text-xl text-brand-primary max-w-3xl mx-auto">
          Una plataforma de aprendizaje diseñada para apoyar el curso de Física I para estudiantes de ingeniería.
        </p>
        <Link 
          to="/unidades"
          className="mt-8 inline-block bg-brand-primary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-dark transition-colors duration-300"
        >
          Explorar Unidades
        </Link>
      </section>

      {/* Course Info Sections */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-serif font-bold text-brand-dark mb-4">Objetivos y Competencias</h2>
          <ul className="space-y-2 text-gray-700 list-disc list-inside">
            <li>Analizar fenómenos físicos aplicando modelos matemáticos.</li>
            <li>Desarrollar habilidades de resolución de problemas.</li>
            <li>Aplicar el método científico en situaciones prácticas.</li>
            <li>Fomentar el pensamiento crítico y la curiosidad científica.</li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-serif font-bold text-brand-dark mb-4">Información General</h2>
          <div className="space-y-3 text-gray-700">
            <p><strong>Horario Semanal:</strong> Lunes y Miércoles, 10:00 - 11:30 AM</p>
            <p><strong>Aula:</strong> Edificio C, Salón 201</p>
            <p><strong>Laboratorio:</strong> Viernes, 9:00 - 11:00 AM, Lab. de Física 1</p>
            <p><strong>Profesor:</strong> MSc. Hussein Moussa</p>
            <p><strong>Horas de Consulta:</strong> Martes y Jueves, 2:00 - 3:00 PM (Oficina 105)</p>
            <p><strong>Contacto:</strong> h.moussa@upe.edu</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
