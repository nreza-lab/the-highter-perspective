import { getPostBySlug, getPosts } from '@/lib/posts';
import { notFound } from 'next/navigation';
import NavHeader from '@/components/NavHeader';
import Image from 'next/image';

type PostPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const posts = await getPosts();
  // Only generate pages for internal posts
  return posts.filter(post => !post.isExternal).map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post || post.isExternal) {
    notFound();
  }

  return (
    <>
      <NavHeader />
      <article className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline mb-4">{post.headline}</h1>
        <p className="text-foreground/60 mb-8 text-lg md:text-xl font-light">{post.excerpt}</p>
        <div className="w-full overflow-hidden mb-8">
            <Image
                src={post.imageUrl}
                alt={post.headline}
                width={1200}
                height={675}
                className="w-full h-auto object-cover"
                {...(post.imageHint && { 'data-ai-hint': post.imageHint })}
            />
        </div>
        <div className="prose prose-lg max-w-none text-[16px] font-[300] text-foreground/90 space-y-6">
            <h2>This is a sample H2 heading</h2>
            <p>{post.content}</p>
            <p>Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor.</p>
        </div>
      </article>
    </>
  );
}