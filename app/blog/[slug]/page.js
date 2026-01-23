import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import BreadcrumbBanner from '@/components/BreadcrumbBanner';

const blogPosts = [
  {
    slug: 'tree-trimming-vs-tree-removal',
    category: 'Tree Care',
    title: 'Tree Trimming vs Tree Removal: What’s Right for Your Property?',
    date: 'March 2025',
    content: [
      {
        type: 'paragraph',
        text: 'Healthy trees add beauty and value to your property, but overgrown or damaged trees can quickly become a safety risk.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'When Tree Trimming Is Enough',
      },
      {
        type: 'paragraph',
        text: 'Trimming helps maintain healthy growth, remove dead branches, and prevent storm damage. It’s ideal for trees that are still structurally sound.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'When Tree Removal Is Necessary',
      },
      {
        type: 'paragraph',
        text: 'If a tree is diseased, leaning, or threatening structures or power lines, full removal may be the safest option.',
      },
      {
        type: 'paragraph',
        text: 'Red Axe Tree Services provides expert assessments to keep your property safe and your trees properly maintained.',
      },
    ],
    imageUrl: '/images/tree-service-blog.jpg',
  },
];


function renderContent(content) {
  return content.map((block, i) => {
    switch (block.type) {
      case 'paragraph':
        if (block.textParts) {
          return (
            <p key={i}>
              {block.textParts.map((part, idx) =>
                typeof part === 'string' ? (
                  part
                ) : part.type === 'link' ? (
                  <Link key={idx} href={part.href} className="text-[var(--gold)] hover:underline">
                    {part.text}
                  </Link>
                ) : null
              )}
            </p>
          );
        }
        return <p key={i}>{block.text}</p>;

      case 'bold':
        return (
          <p key={i} className="font-bold">
            {block.text}
          </p>
        );

      case 'heading':
        if (block.level === 3) {
          return (
            <h3 key={i} className="font-bold mt-8 mb-2 text-2xl">
              {block.text}
            </h3>
          );
        }
        return <h2 key={i}>{block.text}</h2>;

      default:
        return null;
    }
  });
}

export default function BlogPost({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) return notFound();

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: post.title },
  ];

  const moreGuidance = blogPosts.filter((p) => p.slug !== params.slug);

  return (
    <>
      <BreadcrumbBanner crumbs={crumbs} />
      <section className="max-w-6xl mx-auto px-6 py-16 text-gray-900 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <article className="lg:col-span-2">
          <p className="text-sm text-[var(--gold)] font-semibold">{post.category}</p>
          <h1 className="text-4xl font-bold my-2">{post.title}</h1>
          <p className="text-sm text-gray-500 mb-6">Posted {post.date}</p>

          <div className="relative w-full h-64 mb-8 rounded-lg overflow-hidden">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <div className="bg-white/80 rounded-xl shadow-md p-8 prose prose-lg max-w-none">
            {renderContent(post.content)}
          </div>
        </article>

        <aside className="lg:col-span-1">
  {/* More Blogs Section */}
  <div className="bg-[var(--foreground)] p-6 rounded-xl shadow mb-6">
    <h3 className="text-2xl font-bold text-[var(--accent-light)] mb-4">More Insights</h3>
    <ul className="space-y-3">
      {moreGuidance.map((item, i) => (
        <li key={i}>
          <Link
            href={`/blog/${item.slug}`}
            className="text-white underline hover:text-black transition"
          >
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  </div>

  {/* Call-to-Action Box */}
  <div className="bg-[var(--accent-dark)] rounded-xl shadow-md py-6 px-6 text-center flex flex-col items-center">
    <Phone className="text-white w-8 h-8 mb-3" />
    <p className="text-white text-base font-medium leading-tight">
      Free 15-minute consultation
    </p>
    <a
      href="tel:8188095041"
      className="text-white text-xl font-bold hover:underline mt-1"
    >
      (818) 809-5041
    </a>
  </div>
</aside>

      </section>
    </>
  );
}