// ─────────────────────────────────────────────────────────────────────────────
// ADD NEW TEMPLATES HERE — that's the only file you need to edit.
// Each entry generates a card on the hub automatically.
// After adding an entry, also:
//   1. Add a thumbnail image to public/thumbnails/<id>.jpg
//   2. Copy deploy/sites/_template.conf.example → deploy/sites/<id>.conf
//   3. Add one line to the SITES map in deploy/deploy.sh
// ─────────────────────────────────────────────────────────────────────────────

export const templates = [
  {
    id: 'foodtruck',
    name: 'Food Truck',
    tagline: 'Bold, mobile-first site for street food vendors',
    description:
      'A vibrant template featuring a full-screen hero, rotating menu, event calendar, and social media integration — everything a food truck needs to draw a crowd.',
    url: 'https://foodtruck.dirtoverreach.com',
    thumbnail: '/thumbnails/foodtruck.jpg',
    badge: 'Popular',
  },
  {
    id: 'lawyer',
    name: 'Lawyer',
    tagline: 'Authoritative presence for solo attorneys and firms',
    description:
      'A polished, trust-building template with a practice area breakdown, attorney bio, client testimonials, and a consultation booking form.',
    url: 'https://lawyer.dirtoverreach.com',
    thumbnail: '/thumbnails/lawyer.jpg',
    badge: null,
  },
  {
    id: 'realtor',
    name: 'Real Estate Agent',
    tagline: 'Modern showcase for independent agents',
    description:
      'A sleek real estate template featuring property listing cards, an agent bio, client testimonials, and a lead-capture contact form.',
    url: 'https://realtor.dirtoverreach.com',
    thumbnail: '/thumbnails/realtor.jpg',
    badge: 'New',
  },
]
