import { getPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import NavHeader from '@/components/NavHeader';

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 bg-gray-200 gap-px flex-grow">
        {posts.map((post, index) => (
          <PostCard key={post.slug} post={post} index={index} />
        ))}
      </section>
    </div>
  );
}
