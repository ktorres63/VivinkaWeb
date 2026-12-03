import type { Locale } from '../i18n/config';

export interface HeroSlide {
  image: string;
  alt: string;
  kicker: string;
  titleLead: string;
  title: string;
  cta: string;
  href: string;
}

export const heroSlides: Record<Locale, HeroSlide[]> = {
  es: [
  
    {
      image: '/images/hero/slide-1.jpg',
      alt: 'Cordillera de los Andes y ciudadela inca entre nubes',
      kicker: 'Asociación andina · Cultura y memoria',
      titleLead: 'Cultivamos raíces,',
      title: 'Tejemos comunidad',
      cta: 'Conócenos',
      href: '/nosotros',
    },
      {
      image: '/images/hero/slide-4.jpeg',
      alt: 'Dos personas con vestimenta andina tradicional compartiendo una comida típica en una mesa con mantel andino',
      kicker: 'Compartir es parte de nuestra cultura',
      titleLead: 'La mesa también',
      title: 'Nos reúne',
      cta: 'Conócenos',
      href: '/nosotros',
    },
    {
      image: '/images/hero/slide-3.jpg',
      alt: 'Montañas andinas de colores bajo cielo nublado',
      kicker: 'Territorio, reciprocidad y futuro',
      titleLead: 'Iniciativas vivas',
      title: 'Proyectos',
      cta: 'Ver más',
      href: '/proyectos',
    },
  ],
  en: [
   
    {
      image: '/images/hero/slide-1.jpg',
      alt: 'The Andean mountain range and an Inca citadel among the clouds',
      kicker: 'Andean association · Culture and memory',
      titleLead: 'We nurture roots,',
      title: 'We weave community',
      cta: 'About us',
      href: '/nosotros',
    },
     {
      image: '/images/hero/slide-4.jpeg',
      alt: 'Two people in traditional Andean clothing sharing a typical meal at a table with an Andean tablecloth',
      kicker: 'Sharing is part of our culture',
      titleLead: 'Food and memory',
      title: 'Bring us together',
      cta: 'About us',
      href: '/nosotros',
    },
    {
      image: '/images/hero/slide-3.jpg',
      alt: 'Colourful Andean mountains under a cloudy sky',
      kicker: 'Territory, reciprocity and future',
      titleLead: 'Living initiatives',
      title: 'Projects',
      cta: 'See more',
      href: '/proyectos',
    },
  ],
};
