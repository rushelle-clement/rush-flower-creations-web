// Wedding themes shown in the "Weddings in every theme" section.
// `category` opens the Gallery on that filter (see src/data/gallery.js).

export const themes = [
  {
    id: 'tropical',
    name: 'Tropical',
    text: 'Heliconias, anthuriums, birds of paradise and lush palm leaves in fiery orange, red and green — bold, joyful and full of island colour.',
    image: '/images/gallery/tropical-01.webp',
    thumbs: ['/images/gallery/tropical-02.webp', '/images/gallery/tropical-04.webp', '/images/gallery/tropical-03.webp'],
    category: 'tropical',
    featured: true,
  },
  { id: 'classic', name: 'Classic White', text: 'White roses and greenery — timeless and elegant.', image: '/images/gallery/classic-white.webp', category: 'wedding' },
  { id: 'garden', name: 'Garden & Beach', text: 'Open-air ceremonies by the sea or on the lawn.', image: '/images/gallery/garden-01.webp', category: 'garden' },
  { id: 'red', name: 'Romantic Red', text: 'Deep red roses for a rich, classic romance.', image: '/images/gallery/romantic-red.webp', category: 'all' },
  { id: 'blush', name: 'Blush & Pastel', text: 'Soft pinks and creams with trailing greenery.', image: '/images/gallery/engagement-02.webp', category: 'reception' },
]
