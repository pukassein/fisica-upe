
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

interface CardProps {
  title: string;
  description: string;
  linkTo?: string;
  linkText?: string;
  iconName?: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, description, linkTo, linkText, iconName, children }) => {
  const content = (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {iconName && (
        <div className="mb-4">
          <span className="inline-block p-3 bg-brand-light rounded-full">
            <Icon name={iconName} className="h-6 w-6 text-brand-primary" />
          </span>
        </div>
      )}
      <h3 className="text-xl font-bold font-serif text-brand-dark mb-2">{title}</h3>
      <p className="text-gray-600 flex-grow">{description}</p>
      {children}
      {linkTo && (
        <div className="mt-6">
          <span className="inline-flex items-center text-brand-secondary font-semibold group">
            {linkText || 'Ver más'}
            <Icon name="arrowRight" className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      )}
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo} className="block">{content}</Link>;
  }

  return content;
};

export default Card;
