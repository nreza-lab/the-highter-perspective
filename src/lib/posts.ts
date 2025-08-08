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
