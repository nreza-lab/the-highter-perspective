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
    slug: 'space-grids-and-layouts',
    headline: 'Space, grids, and layouts',
    excerpt: 'Learn how to define baseline grids, column grids, spacing, and layouts.',
    content: 'This is the full content of the space, grids, and layouts post.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'grid layout',
    linkUrl: '/post/space-grids-and-layouts',
    isExternal: false,
  },
  {
    slug: 'guide-to-iconography',
    headline: 'A complete guide to iconography',
    excerpt: 'Learn how to create, organize, name, and use icons within a design system.',
    content: 'This is the full content of the guide to iconography post.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'icons design',
    linkUrl: '/post/guide-to-iconography',
    isExternal: false,
  },
  {
    slug: 'typography',
    headline: 'Typography',
    excerpt: 'Learn about choosing typefaces, font weights, styles, sizes, line-heights, and responsive type for your design system.',
    content: 'This is the full content of the typography post.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'typography letters',
    linkUrl: '/post/typography',
    isExternal: false,
  },
  {
    slug: 'guide-to-content-strategy',
    headline: 'Guide to content strategy',
    excerpt: 'Content and microcopy appear all over design system components. This guide will walk you through how to get started with content strategy in your design system.',
    content: 'This is the full content of the guide to content strategy post.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'content writing',
    linkUrl: '/post/guide-to-content-strategy',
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
    slug: 'dribbble-profile',
    headline: 'See my work on Dribbble',
    excerpt: 'A collection of my design work and visual explorations.',
    content: '',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'design portfolio',
    linkUrl: 'https://dribbble.com',
    isExternal: true,
  },
  {
    slug: 'case-study-1',
    headline: 'Case Study: Rebranding a Startup',
    excerpt: 'A deep dive into the process of rebranding a tech startup.',
    content: 'Full content of the rebranding case study.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'branding design',
    linkUrl: '/post/case-study-1',
    isExternal: false,
  },
  {
    slug: 'designing-for-accessibility',
    headline: 'Designing for Accessibility',
    excerpt: 'Tips and best practices for creating inclusive designs.',
    content: 'Full content on designing for accessibility.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'accessibility design',
    linkUrl: '/post/designing-for-accessibility',
    isExternal: false,
  },
  {
    slug: 'the-art-of-storytelling',
    headline: 'The Art of Storytelling in Design',
    excerpt: 'How to use narrative to create compelling user experiences.',
    content: 'Full content on storytelling in design.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'storytelling design',
    linkUrl: '/post/the-art-of-storytelling',
    isExternal: false,
  },
    {
    slug: 'creative-coding',
    headline: 'Exploring Creative Coding',
    excerpt: 'A journey into the world of generative art and creative coding.',
    content: 'This is the full content of the creative coding post.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'generative art',
    linkUrl: '/post/creative-coding',
    isExternal: false,
  },
  {
    slug: 'side-projects',
    headline: 'My Side Projects',
    excerpt: 'A look at some of the fun projects I work on in my spare time.',
    content: 'This is the full content about my side projects.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'side project',
    linkUrl: '/post/side-projects',
    isExternal: false,
  },
  {
    slug: 'reading-list',
    headline: 'My 2024 Reading List',
    excerpt: 'Books on design, technology, and creativity that I\'m reading this year.',
    content: 'This is the full content of my reading list.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'books reading',
    linkUrl: '/post/reading-list',
    isExternal: false,
  },
  {
    slug: 'productivity-tools',
    headline: 'My Favorite Productivity Tools',
    excerpt: 'A list of tools and apps that help me stay organized and focused.',
    content: 'This is the full content about my favorite productivity tools.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'productivity tools',
    linkUrl: '/post/productivity-tools',
    isExternal: false,
  },
  {
    slug: 'design-inspiration',
    headline: 'Sources of Design Inspiration',
    excerpt: 'Where I find inspiration for my design work.',
    content: 'This is the full content about my sources of design inspiration.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'design inspiration',
    linkUrl: '/post/design-inspiration',
    isExternal: false,
  },
  {
    slug: 'workspace-setup',
    headline: 'My Workspace Setup',
    excerpt: 'A look at my desk setup and the gear I use for work.',
    content: 'This is the full content about my workspace setup.',
    imageUrl: 'https://placehold.co/800x600.png',
    imageHint: 'desk setup',
    linkUrl: '/post/workspace-setup',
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
