
import React from 'react';

export interface Unidad {
  id: string;
  title: string;
  description:string;
  goals: string[];
  content: React.ReactNode;
  activities: string[];
  resources: string[];
}

export interface Recurso {
  id: string;
  title: string;
  description: string;
  type: 'diapositiva' | 'simulacion' | 'lectura' | 'guia';
  link: string;
}

export interface Actividad {
  id: string;
  title: string;
  description: string;
  type: 'ejercicio' | 'portafolio' | 'proyecto';
  link?: string;
}

export interface Evaluacion {
  id: string;
  title: string;
  description: string;
  link?: string;
}

// FIX: Add the `Noticia` interface, which is required by the `noticias` constant and the `NoticiasPage` component.
export interface Noticia {
  id: string;
  date: string;
  title: string;
  content: string;
}
