import Link from 'next/link';
import { getPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="text-center py-16 md:py-24 border-b border-foreground">
        <h1 className="text-[28px] font-[800] tracking-wider uppercase">NREZA</h1>
        <nav className="mt-4 flex justify-center space-x-6">
          <Link href="/" className="text-sm font-medium hover:underline">
            Work
          </Link>
          <Link href="/about" className="text-sm font-medium hover:underline">
            About
          </Link>
        </nav>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 bg-foreground gap-px flex-grow">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </section>
    </div>
  );
}
