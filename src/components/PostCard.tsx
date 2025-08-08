import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

interface PostCardProps {
  post: Post;
  index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
  if (post.isImageOnly) {
    return (
      <Link
        href={post.linkUrl}
        target={post.isExternal ? '_blank' : '_self'}
        rel={post.isExternal ? 'noopener noreferrer' : ''}
        className="group relative flex flex-col justify-center items-center bg-background p-0 text-center min-h-[340px] overflow-hidden"
      >
        <Image
          src={post.imageUrl}
          alt={post.imageHint || 'Post image'}
          width={600}
          height={600}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          {...(post.imageHint && { 'data-ai-hint': post.imageHint })}
        />
      </Link>
    );
  }

  return (
    <Link
      href={post.linkUrl}
      target={post.isExternal ? '_blank' : '_self'}
      rel={post.isExternal ? 'noopener noreferrer' : ''}
      className="group relative flex flex-col justify-center items-start bg-background p-10 text-left min-h-[340px]"
    >
      <div className="flex-grow flex flex-col justify-center items-start">
        <h2 className="text-xl font-medium leading-tight mb-2 max-w-md">{post.headline}</h2>
        <p className="text-base font-light text-foreground/60 max-w-md">{post.excerpt}</p>
      </div>
      <div className="absolute bottom-8 right-8 h-16 flex items-end">
        {post.isExternal && (
          <ArrowUpRight className="w-6 h-6 text-foreground/50 group-hover:text-foreground transition-colors" />
        )}
      </div>
    </Link>
  );
}
