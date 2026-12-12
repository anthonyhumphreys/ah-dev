import PostLink from '@/components/BlogCard/CardGradient';
import { getSortedPostsData } from '@/utils/posts';
import Link from 'next/link';

export const metadata = {
  title: 'Writing',
  description:
    'Personal writing by Anthony Humphreys on practical AI, software development, and independent projects.',
};

export default function Home() {
  const posts = getSortedPostsData();

  return (
    <main
      className="mx-auto w-[calc(100%-2rem)] max-w-4xl py-10 md:w-[calc(100%-3rem)] md:py-16"
      id="main-content"
    >
      <h1 className="page-title">Writing</h1>
      {posts.length > 0 ? (
        <ol className="mt-8 divide-y border-y md:mt-12">
          {posts.map((post) => (
            <li key={post.id}>
              <PostLink {...post} />
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-8">
          No posts yet.{' '}
          <Link href="/" className="site-link">
            Back to the homepage
          </Link>
        </p>
      )}
    </main>
  );
}
