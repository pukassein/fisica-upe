import React from 'react';
import Icon from './Icon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="text-center text-xs text-gray-400 space-y-2 mb-4">
          <h4 className="text-sm font-serif font-semibold text-brand-light">
            Diseño de un programa de Física I para estudiantes de ingeniería con apoyo de una plataforma digital de aprendizaje
          </h4>
          <p>
            Trabajo Final Integrador de <span className="font-medium text-gray-200">Hussein Abdul Karin Moussa</span> para la Especialización en Didáctica Universitaria.
          </p>
          <p>
            Tutor: <span className="font-medium text-gray-200">MSc. Andrés Ignacio Espínola Chaparro</span> | Universidad Privada del Este, Paraguay - 2025
          </p>
        </div>

        <div className="border-t border-gray-700 pt-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sm text-gray-300">&copy; 2025 Portal del Alumno. Todos los derechos reservados.</p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Icon name="atom" className="h-5 w-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <span className="sr-only">Link a Moodle</span>
              <Icon name="academic" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
