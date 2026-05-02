import type { Outfit } from '../types';

export const outfitData: Outfit[] = [
  // WEDDING
  {
    id: 'w1',
    title: 'The Ethereal Gown',
    category: 'wedding',
    description: 'A masterpiece of silk and lace, featuring a modern architectural silhouette and delicate hand-embroidery.',
    image: '/wedding-1.png',
    tags: ['bridal', 'haute couture', 'silk']
  },
  {
    id: 'w2',
    title: 'Midnight Ceremony',
    category: 'wedding',
    description: 'Tailored midnight navy tuxedo with silk satin lapels, paired with a crisp piqué shirt.',
    image: '/wedding-2.png',
    tags: ['formal', 'black tie', 'classic']
  },
  {
    id: 'w3',
    title: 'Champagne Gala',
    category: 'wedding',
    description: 'Floor-length champagne silk gown with a dramatic train and beaded bodice.',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
    tags: ['formal', 'wedding', 'luxury']
  },
  {
    id: 'w4',
    title: 'Modern Minimalist Bride',
    category: 'wedding',
    description: 'Sleek white slip dress in heavy silk crepe with a thigh-high slit.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
    tags: ['minimalist', 'modern', 'bridal']
  },
  {
    id: 'w5',
    title: 'Summer Garden Guest',
    category: 'wedding',
    description: 'Flowing floral silk midi dress in pastel tones with strappy sandals.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800',
    tags: ['guest', 'summer', 'floral']
  },
  {
    id: 'w6',
    title: 'Avant-Garde Ivory',
    category: 'wedding',
    description: 'Modern ivory silk suit with asymmetric tailoring and a detachable silk train.',
    image: '/wedding-3.png',
    tags: ['avant-garde', 'ivory', 'modern']
  },

  // CASUAL
  {
    id: 'c1',
    title: 'Cashmere Minimalist',
    category: 'casual',
    description: 'Ultra-soft beige cashmere knit paired with ivory wide-leg linen trousers.',
    image: '/casual-1.png',
    tags: ['quiet luxury', 'minimalist', 'knitwear']
  },
  {
    id: 'c2',
    title: 'Urban Explorer',
    category: 'casual',
    description: 'Structured cotton trench coat over a white organic tee and vintage-wash denim.',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800',
    tags: ['streetwear', 'classic', 'urban']
  },
  {
    id: 'c3',
    title: 'Coastal Ease',
    category: 'casual',
    description: 'Light blue linen button-down with white cotton shorts and leather slides.',
    image: 'https://images.unsplash.com/photo-1520367745676-56196632073f?auto=format&fit=crop&q=80&w=800',
    tags: ['summer', 'coastal', 'relaxed']
  },
  {
    id: 'c4',
    title: 'The Weekend Edit',
    category: 'casual',
    description: 'Oversized charcoal hoodie in heavyweight cotton with matching joggers and designer sneakers.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
    tags: ['athleisure', 'comfort', 'street']
  },
  {
    id: 'c5',
    title: 'Elite Streetwear',
    category: 'casual',
    description: 'Premium oversized hoodie with tailored joggers and limited edition leather sneakers.',
    image: '/casual-2.png',
    tags: ['streetwear', 'elite', 'comfort']
  },

  // PARTY
  {
    id: 'p1',
    title: 'Sequined Noir',
    category: 'party',
    description: 'Dramatic black sequined mini dress with structured shoulders and a deep-V neckline.',
    image: '/party-1.png',
    tags: ['glamour', 'nightlife', 'bold']
  },
  {
    id: 'p2',
    title: 'Velvet Midnight blazer',
    category: 'party',
    description: 'Burgundy velvet double-breasted blazer with black silk details.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
    tags: ['evening', 'velvet', 'refined']
  },
  {
    id: 'p3',
    title: 'Electric Disco',
    category: 'party',
    description: 'Metallic silver slip dress that catches every light on the dance floor.',
    image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&q=80&w=800',
    tags: ['disco', 'metallic', 'fun']
  },

  // OFFICE
  {
    id: 'o1',
    title: 'The Power Suit',
    category: 'office',
    description: 'Expertly tailored charcoal grey suit with a sharp silhouette and Italian wool.',
    image: '/office-1.png',
    tags: ['professional', 'executive', 'tailoring']
  },
  {
    id: 'o2',
    title: 'Smart Tech Casual',
    category: 'office',
    description: 'Navy merino wool polo with tech-fabric chinos and matte leather loafers.',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800',
    tags: ['tech', 'business casual', 'modern']
  },
  {
    id: 'o3',
    title: 'Editorial Executive',
    category: 'office',
    description: 'Oversized white poplin shirt with high-waisted black leather skirt.',
    image: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=800',
    tags: ['fashion forward', 'corporate', 'chic']
  },

  // DATE NIGHT
  {
    id: 'd1',
    title: 'The Little Black Dress',
    category: 'date night',
    description: 'A timeless black slip dress in heavy silk with delicate strap detailing.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800',
    tags: ['romantic', 'timeless', 'chic']
  },
  {
    id: 'd2',
    title: 'Shadow Blazer',
    category: 'date night',
    description: 'Relaxed black blazer over a sheer silk shirt and slim denim.',
    image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=800',
    tags: ['casual romantic', 'evening', 'cool']
  }
];
