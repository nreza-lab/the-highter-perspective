import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { ArrowUpRight } from 'lucide-react';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link
      href={post.linkUrl}
      target={post.isExternal ? '_blank' : '_self'}
      rel={post.isExternal ? 'noopener noreferrer' : ''}
      className="group relative flex flex-col justify-center items-center bg-background p-12 md:p-16 min-h-[480px]"
    >
      <div className="flex-grow flex flex-col justify-center text-center items-center">
        <h2 className="text-[24px] font-[800] font-headline mb-2 max-w-md">{post.headline}</h2>
        <p className="text-[16px] font-[300] text-foreground/80 max-w-sm">{post.excerpt}</p>
      </div>
      {post.isExternal && (
        <ArrowUpRight className="absolute top-6 right-6 w-6 h-6 text-foreground/50 group-hover:text-foreground transition-colors" />
      )}
    </Link>
  );
}
