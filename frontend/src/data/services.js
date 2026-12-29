export const SERVICE_CATEGORIES = [
  {
    id: 'men',
    label: 'Men',
    icon: 'bi-person',
    subtitle: 'Precision grooming, classic cuts, and relaxing scalp care crafted for comfort.',
    services: [
      { id: 'men-haircut', name: 'Haircut', category: 'Men', icon: 'bi-scissors' },
      { id: 'men-kids-haircut', name: 'Kids Haircut', category: 'Men', icon: 'bi-emoji-smile' },
      { id: 'men-beard-trim', name: 'Beard Trim', category: 'Men', icon: 'bi-slash-lg' },
      { id: 'men-shave', name: 'Shave', category: 'Men', icon: 'bi-droplet' },
      { id: 'men-beard-styling', name: 'Beard Styling', category: 'Men', icon: 'bi-brush' },
      { id: 'men-hair-colour', name: 'Hair Colour', category: 'Men', icon: 'bi-palette' },
      { id: 'men-head-massage', name: 'Head Massage', category: 'Men', icon: 'bi-flower1' },
      { id: 'men-groom-package', name: 'Groom Package', category: 'Men', icon: 'bi-gem' },
    ],
  },
  {
    id: 'women',
    label: 'Women',
    icon: 'bi-stars',
    subtitle: 'Bespoke hair transformations, skin rituals, waxing, and bridal elegance.',
    services: [
      { id: 'women-haircut', name: 'Haircut', category: 'Women', icon: 'bi-scissors' },
      { id: 'women-hair-styling', name: 'Hair Styling', category: 'Women', icon: 'bi-wind' },
      { id: 'women-blow-dry', name: 'Blow Dry', category: 'Women', icon: 'bi-brightness-high' },
      { id: 'women-hair-colour', name: 'Hair Colour', category: 'Women', icon: 'bi-palette' },
      { id: 'women-highlights', name: 'Highlights', category: 'Women', icon: 'bi-magic' },
      { id: 'women-smoothening', name: 'Smoothening', category: 'Women', icon: 'bi-water' },
      { id: 'women-straightening', name: 'Straightening', category: 'Women', icon: 'bi-align-center' },
      { id: 'women-keratin', name: 'Keratin', category: 'Women', icon: 'bi-shield-plus' },
      { id: 'women-threading', name: 'Threading', category: 'Women', icon: 'bi-vector-pen' },
      {
        id: 'women-waxing',
        name: 'Waxing (arms, legs, underarms, full body)',
        category: 'Women',
        icon: 'bi-flower2',
      },
      { id: 'women-facial', name: 'Facial', category: 'Women', icon: 'bi-droplet-half' },
      { id: 'women-bleach', name: 'Bleach', category: 'Women', icon: 'bi-sun' },
      { id: 'women-manicure', name: 'Manicure', category: 'Women', icon: 'bi-hand-index' },
      { id: 'women-pedicure', name: 'Pedicure', category: 'Women', icon: 'bi-heart' },
      { id: 'women-saree-draping', name: 'Saree Draping', category: 'Women', icon: 'bi-award' },
      { id: 'women-party-makeup', name: 'Party Makeup', category: 'Women', icon: 'bi-stars' },
      { id: 'women-bridal-makeup', name: 'Bridal Makeup', category: 'Women', icon: 'bi-gem' },
    ],
  },
  {
    id: 'unisex',
    label: 'Unisex',
    icon: 'bi-flower3',
    subtitle: 'Restorative spa treatments and skin rejuvenation open to everyone.',
    services: [
      { id: 'unisex-hair-spa', name: 'Hair Spa', category: 'Unisex', icon: 'bi-droplet' },
      {
        id: 'unisex-dandruff-treatment',
        name: 'Dandruff Treatment',
        category: 'Unisex',
        icon: 'bi-shield-check',
      },
      { id: 'unisex-detan', name: 'Detan', category: 'Unisex', icon: 'bi-sun' },
      { id: 'unisex-cleanup', name: 'Cleanup', category: 'Unisex', icon: 'bi-stars' },
      { id: 'unisex-facial', name: 'Facial', category: 'Unisex', icon: 'bi-flower1' },
      { id: 'unisex-foot-massage', name: 'Foot Massage', category: 'Unisex', icon: 'bi-peace' },
      { id: 'unisex-body-polishing', name: 'Body Polishing', category: 'Unisex', icon: 'bi-gem' },
    ],
  },
];

// Flat lookup map keyed by service id (stores Category: Name label for WhatsApp & DB)
export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((cat) => cat.services);

export const formatServiceLabel = (service) => `${service.category} – ${service.name}`;
