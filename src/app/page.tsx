import Link from 'next/link';
import { getPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="text-left py-8 px-6 md:px-12 border-b border-gray-200">
        <h1 className="text-xl font-bold tracking-wider">NREZA WEB-APP</h1>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 bg-gray-200 gap-px flex-grow">
        {posts.map((post, index) => (
          <PostCard key={post.slug} post={post} index={index} />
        ))}
      </section>
    </div>
  );
}
