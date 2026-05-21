import Link from 'next/link';

export const metadata = {
  title: 'Blogs — Jivita Pharma',
  description: 'Tips, guides, and insights on natural skin care, hair care, and body care from Jivita Pharma experts.',
};

const BLOGS = [
  {
    id: 1,
    title: '5 Natural Ingredients for Glowing Skin',
    excerpt: 'Discover the power of natural ingredients like turmeric, aloe vera, and rose water for achieving radiant, glowing skin naturally without harsh chemicals.',
    category: 'Skin Care',
    date: 'May 10, 2024',
    readTime: '4 min read',
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/pages/category/cover/1716181907.jpg',
    color: '#209be9',
  },
  {
    id: 2,
    title: 'How Onion Extract Strengthens Your Hair',
    excerpt: 'Scientific research backs the use of onion extract for hair growth. Learn how this powerful ingredient works and how to incorporate it into your hair care routine.',
    category: 'Hair Care',
    date: 'May 5, 2024',
    readTime: '5 min read',
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/pages/category/cover/1716181919.jpg',
    color: '#81c408',
  },
  {
    id: 3,
    title: 'The Ultimate Body Care Routine',
    excerpt: 'A step-by-step guide to building a consistent body care routine with natural products that will leave your skin feeling soft, smooth, and nourished.',
    category: 'Body Care',
    date: 'April 28, 2024',
    readTime: '6 min read',
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/pages/category/cover/1716181934.jpg',
    color: '#209be9',
  },
  {
    id: 4,
    title: 'Benefits of Bhringraj for Hair Growth',
    excerpt: 'Bhringraj, the "king of herbs" for hair, has been used in Ayurvedic medicine for centuries. Explore its remarkable benefits for hair growth and scalp health.',
    category: 'Hair Care',
    date: 'April 20, 2024',
    readTime: '4 min read',
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/pages/category/cover/1716181919.jpg',
    color: '#81c408',
  },
  {
    id: 5,
    title: 'Summer Skin Care Tips for Indian Climate',
    excerpt: 'Hot and humid summers can be tough on your skin. Here are expert tips for keeping your skin healthy, hydrated, and protected during the Indian summer season.',
    category: 'Skin Care',
    date: 'April 15, 2024',
    readTime: '5 min read',
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/pages/category/cover/1716181907.jpg',
    color: '#209be9',
  },
  {
    id: 6,
    title: 'Why Choose Natural Over Chemical Products',
    excerpt: 'The shift towards natural beauty products is more than a trend. Learn why natural ingredients are better for your body, and the environment, in the long run.',
    category: 'Wellness',
    date: 'April 8, 2024',
    readTime: '7 min read',
    img: 'https://jivitapharma.co.in/jivitapharma.co.in/assets/upload/pages/category/cover/1716181934.jpg',
    color: '#81c408',
  },
];

export default function BlogsPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div
        className="py-16 text-white"
        style={{ background: 'linear-gradient(242deg, rgba(228,95,90,1) 0%, rgba(32,155,233,1) 59%, rgba(32,155,233,1) 80%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Blogs</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-3">Blogs</h1>
          <p className="text-white/85 text-base max-w-xl">Expert tips, guides, and insights on natural skin, hair, and body care.</p>
        </div>
      </div>

      {/* Blog Grid */}
      <section className="sec-py">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOGS.map(post => (
              <article key={post.id} className="product-card bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="overflow-hidden" style={{ height: 200 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.img}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: post.color }}>
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400">{post.readTime}</span>
                  </div>
                  <h2 className="font-extrabold text-[#292929] text-base leading-snug mb-2 hover:text-[#209be9] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{post.date}</span>
                    <button className="text-xs font-bold text-[#209be9] hover:text-[#1a89d0] transition-colors">
                      Read More →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
