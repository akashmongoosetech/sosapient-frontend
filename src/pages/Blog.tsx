import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import BlogHero from '../components/Blog/BlogHero';
import BlogSearch from '../components/Blog/BlogSearch';
import BlogGrid from '../components/Blog/BlogGrid';
import BlogNewsletter from '../components/Blog/BlogNewsletter';
import { siteUrl } from '../utils/blog';
import SafeImage from '../components/common/SafeImage';
import { resolveImageUrl } from '../utils/imageUrl';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  authorImage: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

const Blog: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get('cat') || 'All');
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [loading, setLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(() => Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1));
  const [totalPages, setTotalPages] = useState(1);
  const [featured, setFeatured] = useState<BlogPost | null>(null);

  // Keep URL in sync so pages 2+ and filters are crawlable/shareable (?q=&cat=&page=)
  useEffect(() => {
    const next: Record<string, string> = {};
    if (searchTerm) next.q = searchTerm;
    if (selectedCategory && selectedCategory !== 'All') next.cat = selectedCategory;
    if (currentPage > 1) next.page = String(currentPage);
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, selectedCategory, currentPage]);

  const abortRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const t = setTimeout(() => {
      fetchCategories(controller.signal);
      fetchFeatured(controller.signal);
    }, 0);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, []);

  // Fetch blogs whenever page, search, or category changes (debounced to avoid double-fetch on filter reset)
  useEffect(() => {
    const controller = new AbortController();
    const t = setTimeout(() => {
      fetchBlogs(controller.signal);
    }, 300);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, searchTerm, selectedCategory]);

  const handleSearchChange = (value: string) => {
    setCurrentPage(1);
    setSearchTerm(value);
  };

  const handleCategoryChange = (value: string) => {
    setCurrentPage(1);
    setSelectedCategory(value);
  };

  const fetchFeatured = async (signal?: AbortSignal) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/blogs?featured=true&limit=1&status=published`, { signal });
      if (!response.ok) return;
      const data = await response.json();
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        const post = data.data[0];
        setFeatured({
          id: post._id,
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          image: resolveImageUrl(post.image),
          author: post.author.name,
          authorImage: resolveImageUrl(post.author.image),
          date: post.publishedAt || post.createdAt,
          readTime: post.readTime || '5 min read',
          category: post.category,
          tags: post.tags
        });
      }
    } catch {
      // featured hero is optional
    }
  };

  const fetchBlogs = async (signal?: AbortSignal) => {
    // Keep existing content mounted during refetch (no focus loss / layout shift).
    const firstLoad = blogPosts.length === 0 && !error;
    try {
      if (firstLoad) setLoading(true);
      else setIsFetching(true);
      setError(null);
      let url = `${import.meta.env.VITE_BASE_URL}/api/blogs?page=${currentPage}&limit=6&status=published`;
      if (selectedCategory && selectedCategory !== 'All') {
        url += `&category=${encodeURIComponent(selectedCategory)}`;
      }
      if (searchTerm) {
        url += `&search=${encodeURIComponent(searchTerm)}`;
      }
      const response = await fetch(url, { signal });
      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }
      const data = await response.json();
      if (!mountedRef.current) return;
      if (data.success) {
        const transformedPosts = data.data.map((post: any) => ({
          id: post._id,
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          image: resolveImageUrl(post.image),
          author: post.author.name,
          authorImage: resolveImageUrl(post.author.image),
          date: post.publishedAt || post.createdAt,
          readTime: post.readTime || '5 min read',
          category: post.category,
          tags: post.tags
        }));
        setBlogPosts(transformedPosts);
        setTotalPages(data.pagination?.totalPages || 1);
      } else {
        setError(data.error || data.message || 'Failed to fetch blogs.');
        setBlogPosts([]);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (!mountedRef.current) return;
      setError('Error fetching blogs. Please try again later.');
      setBlogPosts([]);
    } finally {
      if (mountedRef.current) {
        setLoading(false);
        setIsFetching(false);
      }
    }
  };

  const defaultCategories = ['All', 'Technology', 'Design', 'Mobile Development', 'Web Development', 'AI/ML', 'Cybersecurity', 'Business', 'Tutorial'];

  const fetchCategories = async (signal?: AbortSignal) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/blogs/categories`, { signal });
      if (!response.ok) throw new Error('categories failed');
      const data = await response.json();
      if (!mountedRef.current) return;
      if (!data?.success || !Array.isArray(data.data) || data.data.length === 0) {
        setCategories(defaultCategories);
      } else {
        setCategories(['All', ...data.data]);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (mountedRef.current) setCategories(defaultCategories);
    }
  };

  const retryLoad = () => {
    setError(null);
    fetchBlogs();
    fetchCategories();
    fetchFeatured();
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 min-h-screen">
        <BlogHero />
        <div className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="text-gray-600 dark:text-gray-400 mt-4">Loading blog posts...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && blogPosts.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 min-h-screen">
        <BlogHero />
        <div className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="text-red-600 dark:text-red-400 text-lg font-semibold">{error}</div>
              <p className="text-gray-600 dark:text-gray-400 mt-4">Please try again later.</p>
              <button
                onClick={retryLoad}
                className="mt-6 rounded-lg bg-primary-600 px-6 py-2.5 font-semibold text-white hover:bg-primary-700"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const canonical = `${siteUrl()}/blog`;

  return (
    <div className="bg-white dark:bg-gray-900">
      <Helmet>
        <title>Blog | SoSapient — Insights, guides and updates</title>
        <meta name="description" content="Explore SoSapient insights on web development, AI/ML, cybersecurity and business growth — practical guides and updates from our team." />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:title" content="Blog | SoSapient" />
        <meta property="og:description" content="Explore SoSapient insights on web development, AI/ML, cybersecurity and business growth — practical guides and updates from our team." />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta property="og:image:alt" content="SoSapient — Blog" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Blog | SoSapient" />
        <meta name="twitter:description" content="Explore SoSapient insights on web development, AI/ML, cybersecurity and business growth — practical guides and updates from our team." />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta name="twitter:image:alt" content="SoSapient — Blog" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Blog | SoSapient',
            description: 'Insights, guides and updates on web development, AI/ML, cybersecurity and business.',
            url: canonical
          })}
        </script>
      </Helmet>
      <BlogHero />
      {featured && !searchTerm && selectedCategory === 'All' && currentPage === 1 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-4" aria-label="Featured article">
          <Link to={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 md:grid-cols-2">
            <SafeImage src={featured.image} alt={featured.title} className="h-64 w-full object-cover md:h-full" fetchPriority="high" decoding="async" width={800} height={450} />
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary-600">Featured · {featured.category}</span>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 group-hover:underline dark:text-white">{featured.title}</h2>
              <p className="mt-2 line-clamp-3 text-gray-600 dark:text-gray-400">{featured.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600">
                Read article <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </section>
      )}
      <BlogSearch
        searchTerm={searchTerm}
        setSearchTerm={handleSearchChange}
        selectedCategory={selectedCategory}
        setSelectedCategory={handleCategoryChange}
        categories={categories}
      />
      <BlogGrid posts={blogPosts} />
      {isFetching && (
        <p role="status" className="my-4 text-center text-sm text-gray-500 dark:text-gray-400">
          Updating results…
        </p>
      )}
      {error && blogPosts.length > 0 && (
        <div role="alert" className="mx-auto my-4 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}{' '}
            <button onClick={retryLoad} className="font-semibold underline">
              Retry
            </button>
          </div>
        </div>
      )}
      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center my-8 space-x-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 disabled:opacity-50"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-4 py-2 rounded ${currentPage === idx + 1 ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200'}`}
            >
              {idx + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
      <BlogNewsletter />
    </div>
  );
};

export default Blog;