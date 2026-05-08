import { posts } from './lib/posts.js';
import PostLink from './components/PostLink.js';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-blue font-sans">
      <main className="container py-12">
        <div className="card p-6 mb-8">
          <h1 className="text-4xl font-bold text-center mb-4 text-blue dark:text-zinc-50">
            ABC E-commerce Blog
          </h1>
          <p className="text-center muted">
            Welcome to ABC's blog on real-time e-commerce solutions in Kigali.
          </p>
        </div>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Latest posts</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostLink key={post.id} post={post} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
