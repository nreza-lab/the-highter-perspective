export interface Post {
  slug: string;
  headline: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageHint: string;
  linkUrl: string;
  isExternal: boolean;
}

const mockPosts: Post[] = [
  {
    slug: 'first-post',
    headline: 'Exploring the Alps',
    excerpt: 'A journey through the breathtaking landscapes of the Swiss Alps, capturing the serene beauty of the mountains.',
    content: 'This is the full content of the Alps exploration post. We started our journey in a small village, surrounded by towering peaks and lush green valleys. The air was crisp, and the sound of cowbells echoed in the distance. Each day brought a new adventure, from hiking challenging trails to discovering hidden waterfalls.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'mountains landscape',
    linkUrl: '/post/first-post',
    isExternal: false,
  },
  {
    slug: 'my-twitter-profile',
    headline: 'Follow me on X',
    excerpt: 'Stay updated with my latest thoughts, projects, and retweets. Follow my journey on X (formerly Twitter).',
    content: '',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'social media icon',
    linkUrl: 'https://twitter.com',
    isExternal: true,
  },
  {
    slug: 'second-post',
    headline: 'The Art of Minimalism',
    excerpt: 'Discovering how less can be more in design, lifestyle, and creativity. A deep dive into minimalist principles.',
    content: 'This is the full content of The Art of Minimalism post. It all started when I decided to declutter my workspace. This simple act led to a profound shift in my perspective on possessions, design, and life itself. Minimalism is not about deprivation; it is about intentionality.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'minimalist design',
    linkUrl: '/post/second-post',
    isExternal: false,
  },
  {
    slug: 'my-github-profile',
    headline: 'Check out my code on GitHub',
    excerpt: 'Explore my open-source projects, contributions, and coding experiments. Fork, star, and collaborate!',
    content: '',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'code laptop',
    linkUrl: 'https://github.com',
    isExternal: true,
  },
  {
    slug: 'third-post',
    headline: 'Urban Photography',
    excerpt: 'Capturing the candid moments and architectural wonders of city life.',
    content: 'This is the full content of the urban photography post. There is a raw energy in the city that I try to convey through my lens. From the towering skyscrapers to the quiet alleyways, every corner has a story to tell.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'city skyline',
    linkUrl: '/post/third-post',
    isExternal: false,
  },
  {
    slug: 'fourth-post',
    headline: 'A Guide to Street Food',
    excerpt: 'Exploring the best street food from around the world, one bite at a time.',
    content: 'This is the full content of the street food guide. Food is a universal language, and street food is its most authentic dialect. This guide is a celebration of the flavors, cultures, and stories behind the world\'s most delicious street food.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'food market',
    linkUrl: '/post/fourth-post',
    isExternal: false,
  },
  {
    slug: 'my-linkedin-profile',
    headline: 'Connect on LinkedIn',
    excerpt: 'Let\'s connect and talk about technology, design, and future opportunities.',
    content: '',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'professional network',
    linkUrl: 'https://linkedin.com',
    isExternal: true,
  },
  {
    slug: 'fifth-post',
    headline: 'The Future of Remote Work',
    excerpt: 'How the landscape of work is changing and what to expect in the coming years.',
    content: 'Full content on the future of remote work. The pandemic accelerated a trend that was already underway. Now, companies and employees are navigating a new reality, one that offers more flexibility but also new challenges.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'home office',
    linkUrl: '/post/fifth-post',
    isExternal: false,
  },
];

export const getPosts = async (): Promise<Post[]> => {
  // In a real app, this would fetch from Sanity CMS
  await new Promise(resolve => setTimeout(resolve, 50)); // simulate network delay
  return mockPosts;
};

export const getPostBySlug = async (slug: string): Promise<Post | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 50)); // simulate network delay
  return mockPosts.find(p => p.slug === slug);
};
