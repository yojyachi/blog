export const posts = [
  {
    id: 1,
    title: 'AURA Drops: The Midnight Runner Capsule',
    author: 'Mina Sato',
    date: '2026-07-10',
    category: 'Latest Drops',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    excerpt: 'A first look at the new capsule blending technical layers, sculpted silhouettes, and nocturnal color stories.',
    readTime: '5 min read',
    content: 'AURA introduces the Midnight Runner capsule, an editorial drop shaped by wet streets, soft light, and engineered comfort. The collection pairs brushed nylon jackets with sculptural denim and an understated palette of black, sand, and bone. Each piece is designed to feel both architectural and lived in, capturing the tension between late-night movement and quiet luxury. The capsule is now available through the seasonal release calendar, with limited pieces landing in select cities.'
  },
  {
    id: 2,
    title: 'How to Style the New Oversized Layer',
    author: 'Noah Reed',
    date: '2026-07-08',
    category: 'Styling Guides',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    excerpt: 'Refined layers, tucked trousers, and clean sneakers make this shape feel effortless rather than overdone.',
    readTime: '4 min read',
    content: 'The oversized layer is one of the strongest silhouettes in contemporary streetwear. To balance volume, pair it with carefully tailored trousers and a compact sneaker. Keep accessories minimal and let the coat or jacket command attention. The result feels editorial and sharp, with just enough tension to suggest confidence rather than performance.'
  },
  {
    id: 3,
    title: 'Why the City Still Defines Streetwear',
    author: 'Kaya Chen',
    date: '2026-07-05',
    category: 'Fashion Trends',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    excerpt: 'The streets remain the ultimate runway, and the best labels are turning everyday movement into culture.',
    readTime: '6 min read',
    content: 'Streetwear has always been born from the city, where transit, weather, and improvisation create visual language. Today that spirit feels more relevant than ever as designers reinterpret utility, sportswear, and subcultural dressing with a premium lens. The modern consumer no longer wants costume; they want pieces that carry history while looking forward.'
  },
  {
    id: 4,
    title: 'Sneaker Culture, Reimagined',
    author: 'Leo Ortiz',
    date: '2026-06-30',
    category: 'Sneaker Culture',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
    excerpt: 'The new wave of sneakers values restraint, texture, and the way a pair can pivot any outfit.',
    readTime: '5 min read',
    content: 'AURA’s latest sneaker story takes a quieter approach. Instead of loud branding, the focus is on shape, ride, and tactile finish. That shift mirrors the wider culture where minimal design feels more disruptive than excess. It also means the pair is easier to wear: with loose denim, tailored separates, and crisp layers.'
  },
  {
    id: 5,
    title: 'Behind the Brand: Crafting a Quiet Myth',
    author: 'Mina Sato',
    date: '2026-06-25',
    category: 'Behind the Brand',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    excerpt: 'What makes a label feel timeless is not volume, but clarity of point of view.',
    readTime: '7 min read',
    content: 'AURA was built as a response to the noise of trend-chasing. The brand is driven by a belief that clothing should feel precise, atmospheric, and emotionally durable. That philosophy appears in every release, from fabric selection to the pacing of launches. The result is a label that feels intimate and collectible rather than mass-market.'
  },
  {
    id: 6,
    title: 'Studio Notes with the Vinyl Collective',
    author: 'Kaya Chen',
    date: '2026-06-18',
    category: 'Artist Collaborations',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
    excerpt: 'An experimental drop inspired by sound, texture, and the choreography of movement.',
    readTime: '4 min read',
    content: 'For this collaboration, AURA worked with the Vinyl Collective to create a limited collection where silhouette and rhythm became one. The garments carry raw edge, printed textures, and subtle nods to club culture without feeling literal. It is an example of how streetwear can turn collaboration into atmosphere.'
  },
  {
    id: 7,
    title: 'Lookbook: Under Low Light',
    author: 'Noah Reed',
    date: '2026-06-12',
    category: 'Lookbooks',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    excerpt: 'The latest editorial scene explores geometry, shadow, and the softness of late summer evenings.',
    readTime: '6 min read',
    content: 'Under Low Light is a lookbook built around the idea that atmosphere can carry a collection. The photos were shot in industrial spaces and empty transit corridors, letting the garments appear both grounded and cinematic. The styling leans into tactile contrast and quiet confidence rather than ornament.'
  },
  {
    id: 8,
    title: 'The Night Market: Community, Style, and Sound',
    author: 'Leo Ortiz',
    date: '2026-06-08',
    category: 'Community Events',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80',
    excerpt: 'An intimate event where local creators and fashion friends gathered to share stories and music.',
    readTime: '5 min read',
    content: 'The Night Market brought together a mix of vintage collectors, DJs, local artists, and close friends of the brand. The event showed that community remains the strongest part of streetwear culture, and that the feeling of discovery matters as much as the apparel itself.'
  },
  {
    id: 9,
    title: 'Five Rules for Building a Capsule Wardrobe',
    author: 'Mina Sato',
    date: '2026-06-01',
    category: 'Fashion Tips',
    image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80',
    excerpt: 'A curated closet should feel intentional, versatile, and quietly expressive.',
    readTime: '4 min read',
    content: 'A strong capsule wardrobe should be built around essentials that can be worn in different combinations. Focus on structure, tone, and texture before chasing novelty. Good pieces should be easy to layer and easy to remember, which is exactly what gives them longevity.'
  }
]

export const featuredPost = posts[0]
export const trendingPosts = posts.slice(1, 4)
export const latestPosts = posts.slice(0, 6)
