// Cliente de imágenes - Usa imágenes LOCALES
import inicioImg from '../../assets/images/inicio.png';
import nudoImg from '../../assets/images/nudo.png';
import desenlaceImg from '../../assets/images/desenlace.png';

export class ImageGeneratorClient {
  constructor() {
    // Usar DIRECTAMENTE las imágenes importadas
    this.images = {
      inicio: {
        label: '🌅 Inicio',
        description: 'Judy visita a sus padres en la granja',
        imageUrl: inicioImg
      },
      nudo: {
        label: '⚡ Nudo',
        description: 'Judy descubre las flores aulladoras',
        imageUrl: nudoImg
      },
      desenlace: {
        label: '🎉 Desenlace',
        description: 'Judy resuelve el misterio',
        imageUrl: desenlaceImg
      }
    };

    // Placeholders de respaldo
    this.placeholders = {
      inicio: this.createPlaceholder('🌅', 'INICIO', '#87CEEB'),
      nudo: this.createPlaceholder('⚡', 'NUDO', '#FFE4B5'),
      desenlace: this.createPlaceholder('🎉', 'DESENLACE', '#FFD700')
    };
  }

  createPlaceholder(emoji, title, color) {
    return `data:image/svg+xml,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
        <rect fill="${color}" width="512" height="512" rx="20" opacity="0.5"/>
        <rect fill="white" width="512" height="512" rx="20" opacity="0.3"/>
        <text x="256" y="220" text-anchor="middle" font-size="120">${emoji}</text>
        <text x="256" y="320" text-anchor="middle" font-size="40" fill="#333" font-weight="bold">${title}</text>
        <text x="256" y="370" text-anchor="middle" font-size="18" fill="#666">Imagen no encontrada</text>
      </svg>
    `)}`;
  }

  generateStoryImages(storyTitle, storyContent) {
    console.log('🖼️ Cargando imágenes locales para:', storyTitle);
    console.log('📷 Inicio:', this.images.inicio.imageUrl);
    console.log('📷 Nudo:', this.images.nudo.imageUrl);
    console.log('📷 Desenlace:', this.images.desenlace.imageUrl);

    return [
      {
        part: 'inicio',
        label: this.images.inicio.label,
        description: this.images.inicio.description,
        imageUrl: this.images.inicio.imageUrl,
        placeholderUrl: this.placeholders.inicio,
        order: 1
      },
      {
        part: 'nudo',
        label: this.images.nudo.label,
        description: this.images.nudo.description,
        imageUrl: this.images.nudo.imageUrl,
        placeholderUrl: this.placeholders.nudo,
        order: 2
      },
      {
        part: 'desenlace',
        label: this.images.desenlace.label,
        description: this.images.desenlace.description,
        imageUrl: this.images.desenlace.imageUrl,
        placeholderUrl: this.placeholders.desenlace,
        order: 3
      }
    ];
  }
}

export const imageGenerator = new ImageGeneratorClient();