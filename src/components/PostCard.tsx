import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { ArrowUpRight } from 'lucide-react';

interface PostCardProps {
  post: Post;
  index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
  const isInternalPostWithNumber = !post.isExternal && index < 4;

  return (
    <Link
      href={post.linkUrl}
      target={post.isExternal ? '_blank' : '_self'}
      rel={post.isExternal ? 'noopener noreferrer' : ''}
      className="group relative flex flex-col bg-background p-8 md:p-10"
    >
      <div className="flex-grow">
        {isInternalPostWithNumber && (
          <div className="text-xs text-foreground/50 mb-10">
            0{index + 1}
          </div>
        )}
         {!isInternalPostWithNumber && post.isExternal && (
            <div className="h-7 mb-10"></div>
        )}
        <h2 className="text-4xl font-normal leading-tight mb-4">{post.headline}</h2>
        <p className="text-base font-normal text-foreground/70 max-w-md">{post.excerpt}</p>
      </div>
      <div className="h-16 flex items-end">
        {post.isExternal && (
          <ArrowUpRight className="w-6 h-6 text-foreground/50 group-hover:text-foreground transition-colors" />
        )}
      </div>
    </Link>
  );
}
