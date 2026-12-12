import type { PostMeta } from '@/utils/posts';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

export default function PostLink({
  id,
  title,
  summary,
  readingTimeMinutes,
  heading: Heading = 'h2',
}: Pick<PostMeta, 'id' | 'title' | 'summary'> & {
  readingTimeMinutes?: number;
  heading?: 'h2' | 'h3';
}) {
  return (
    <Link
      href={`/blog/posts/${id}`}
      className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-5 md:py-6"
    >
      <Heading className="text-balance text-xl font-semibold leading-tight tracking-tight group-hover:text-primary group-hover:underline md:text-2xl">
        {title}
      </Heading>
      <ArrowRightIcon aria-hidden="true" className="size-4 text-primary" />
      <p className="col-span-full mt-2 max-w-prose text-pretty leading-7 text-muted-foreground">
        {summary}
      </p>
      {readingTimeMinutes && (
        <p className="mt-2 text-sm text-muted-foreground">{readingTimeMinutes} min read</p>
      )}
    </Link>
  );
}
