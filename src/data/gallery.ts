import type { Locale } from '../i18n/config';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  /** Ruta pública de la fotografía real. Mientras esté vacía se muestra un marcador. */
  src?: string;
  alt?: string;
  /** Fotografía vertical: se recorta desde arriba para no cortar los rostros. */
  portrait?: boolean;
}

/**
 * Galería.
 * Las fotografías se guardan en /public/images/galeria y deben publicarse
 * con autorización de las personas retratadas.
 */
export const galleryItems: Record<Locale, GalleryItem[]> = {
  es: [
    {
      id: 'g1',
      title: 'Poncho y tradición',
      category: 'Cultura',
      src: '/images/galeria1.jpg',
      alt: 'Hombre con poncho andino de flecos y sombrero tradicional, de pie en el campo',
      portrait: true,
    },
    {
      id: 'g2',
      title: 'Sabores de la comunidad',
      category: 'Comunidad',
      src: '/images/galeria2.jpg',
      alt: 'Mujer con vestimenta tradicional andina y sombrero adornado con flores, sosteniendo una pequeña taza en el campo',
    },
    {
      id: 'g3',
      title: 'Niñez andina',
      category: 'Comunidad',
      src: '/images/galeria3.jpg',
      alt: 'Tres niños con ponchos coloridos y sombreros tradicionales frente a un paisaje de montañas',
    },
    {
      id: 'g4',
      title: 'Saberes de la tierra',
      category: 'Cultura',
      src: '/images/galeria4.jpg',
      alt: 'Mujer con vestimenta tradicional sentada, seleccionando hierbas y flores',
    },
    {
      id: 'g5',
      title: 'Sonrisa de la comunidad',
      category: 'Comunidad',
      src: '/images/galeria5.jpg',
      alt: 'Niña con vestimenta tradicional andina sonriendo en el campo',
    },
    {
      id: 'g6',
      title: 'Un abrazo de comunidad',
      category: 'Comunidad',
      src: '/images/galeria6.jpg',
      alt: 'Mujer con vestimenta tradicional abrazando a un niño',
      portrait: true,
    },
  ],
  en: [
    {
      id: 'g1',
      title: 'Poncho and tradition',
      category: 'Culture',
      src: '/images/galeria1.jpg',
      alt: 'Man wearing a fringed Andean poncho and a traditional hat, standing in the countryside',
      portrait: true,
    },
    {
      id: 'g2',
      title: 'Flavours of the community',
      category: 'Community',
      src: '/images/galeria2.jpg',
      alt: 'Woman in traditional Andean dress and a flower-decorated hat holding a small cup in the countryside',
    },
    {
      id: 'g3',
      title: 'Andean childhood',
      category: 'Community',
      src: '/images/galeria3.jpg',
      alt: 'Three children wearing colourful ponchos and traditional hats against a mountain landscape',
    },
    {
      id: 'g4',
      title: 'Knowledge of the land',
      category: 'Culture',
      src: '/images/galeria4.jpg',
      alt: 'Woman in traditional dress sitting and sorting herbs and flowers',
    },
    {
      id: 'g5',
      title: 'A smile from the community',
      category: 'Community',
      src: '/images/galeria5.jpg',
      alt: 'Girl in traditional Andean dress smiling in the countryside',
    },
    {
      id: 'g6',
      title: 'A community embrace',
      category: 'Community',
      src: '/images/galeria6.jpg',
      alt: 'Woman in traditional dress embracing a child',
      portrait: true,
    },
  ],
};
