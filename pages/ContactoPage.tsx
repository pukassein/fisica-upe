
import React, { useState } from 'react';

const ContactoPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle form submission (e.g., send to an API)
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-dark">Contacto y Foro</h1>
        <p className="mt-2 text-lg text-gray-600">¿Tienes dudas? Envíame un mensaje o únete al foro de discusión.</p>
      </div>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-serif font-bold text-brand-dark mb-6">Enviar un Mensaje</h2>
          {submitted ? (
            <div className="text-center p-4 bg-green-100 text-green-800 rounded-md">
              <p>¡Gracias! Tu mensaje ha sido enviado con éxito.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre</label>
                <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
                <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Mensaje</label>
                <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary transition-colors">
                  Enviar Mensaje
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col justify-center items-center text-center">
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-6">Foro de Discusión</h2>
            <p className="text-gray-600 mb-6">
                Únete a la conversación con tus compañeros en nuestro foro oficial del curso para resolver dudas, compartir recursos y colaborar en proyectos.
            </p>
            <a 
                href="#"
                className="inline-block bg-brand-secondary text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-primary transition-colors duration-300"
            >
                Ir al Foro
            </a>
        </div>

      </div>
    </div>
  );
};

export default ContactoPage;
