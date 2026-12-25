import { Home } from '@/components/Home/Home';
import { getSortedPostsData } from '@/utils/posts';

export default function HomePage() {
  return <Home posts={getSortedPostsData()} />;
}
