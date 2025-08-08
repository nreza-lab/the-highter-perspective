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
