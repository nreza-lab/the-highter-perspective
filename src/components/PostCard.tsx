import Image from 'next/image';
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
      className="group relative flex flex-col bg-background p-6 md:p-8"
    >
      <div className="aspect-video w-full overflow-hidden mb-6">
        <Image
          src={post.imageUrl}
          alt={post.headline}
          width={800}
          height={600}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          {...(post.imageHint && { 'data-ai-hint': post.imageHint })}
        />
      </div>
      <div className="flex-grow">
        <h2 className="text-[22px] font-[500] font-headline mb-2">{post.headline}</h2>
        <p className="text-[16px] font-[300] text-foreground/80">{post.excerpt}</p>
      </div>
      {post.isExternal && (
        <ArrowUpRight className="absolute top-4 right-4 w-6 h-6 text-foreground/50 group-hover:text-foreground transition-colors" />
      )}
    </Link>
  );
}
