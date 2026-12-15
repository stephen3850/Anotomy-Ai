import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, Clock, ArrowRight, Sparkles, Filter } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { INITIAL_BLOG_POSTS, BLOG_CATEGORIES, BlogPost } from '../services/blogData';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = INITIAL_BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'All Articles' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = INITIAL_BLOG_POSTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <SEO
        title="Anatomy Insights — Educational Articles & Study Guides"
        description="Explore the science of the human body through educational articles, anatomical discoveries, study guides and practical learning resources."
      />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-softTeal border border-brandTeal/30 text-brandTeal px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Educational Anatomy Journal</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-textPrimary tracking-tight">Anatomy Insights</h1>
        <p className="text-sm sm:text-base text-textSecondary leading-relaxed">
          Explore the science of the human body through educational articles, anatomical discoveries, study guides and practical learning resources.
        </p>
      </div>

      {/* Search & Category Filter Toolbar */}
      <div className="bg-white border border-borderLight rounded-2xl p-4 shadow-card-soft space-y-4">
        <div className="relative max-w-xl mx-auto">
          <Search className="w-5 h-5 text-textSecondary absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, keywords, or tags..."
            className="w-full bg-pageBg border border-borderLight focus:border-brandTeal rounded-xl pl-10 pr-4 py-2.5 text-xs text-textPrimary placeholder-textSecondary focus:outline-none"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 justify-start sm:justify-center">
          <Filter className="w-4 h-4 text-textSecondary shrink-0 ml-2" />
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition shrink-0 border ${
                selectedCategory === cat
                  ? 'bg-brandTeal text-white border-brandTeal shadow-sm'
                  : 'bg-pageBg border-borderLight text-textSecondary hover:border-brandTeal/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Post Banner */}
      {featuredPost && selectedCategory === 'All Articles' && !searchQuery && (
        <div className="bg-white border border-borderLight rounded-3xl overflow-hidden shadow-card-hover grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 h-72 lg:h-auto overflow-hidden">
            <img src={featuredPost.imageUrl} alt={featuredPost.title} className="w-full h-full object-cover" />
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-xs">
                <span className="bg-softTeal text-brandTeal font-extrabold px-3 py-1 rounded-full uppercase tracking-wider text-[10px]">
                  Featured • {featuredPost.category}
                </span>
                <span className="text-textSecondary">{featuredPost.readTime}</span>
              </div>

              <h2 className="text-2xl font-extrabold text-textPrimary leading-snug">
                <Link to={`/blog/${featuredPost.slug}`} className="hover:text-brandTeal transition">
                  {featuredPost.title}
                </Link>
              </h2>

              <p className="text-xs text-textSecondary leading-relaxed">{featuredPost.excerpt}</p>
            </div>

            <div className="pt-4 border-t border-borderLight flex items-center justify-between">
              <span className="text-xs text-textSecondary font-semibold">{featuredPost.author}</span>
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="bg-brandTeal hover:bg-brandTeal-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition inline-flex items-center space-x-1"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Articles Grid */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-textPrimary">All Published Articles ({filteredPosts.length})</h3>

        {filteredPosts.length === 0 ? (
          <div className="bg-white border border-borderLight rounded-2xl p-12 text-center space-y-3">
            <p className="text-sm font-bold text-textPrimary">No articles match your search criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory('All Articles');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-brandTeal hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white border border-borderLight rounded-2xl overflow-hidden hover:shadow-card-hover transition flex flex-col justify-between">
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-white/95 text-brandTeal text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-2 text-[11px] text-textSecondary">
                      <span>{post.publishedAt}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h4 className="text-base font-bold text-textPrimary leading-snug line-clamp-2">
                      <Link to={`/blog/${post.slug}`} className="hover:text-brandTeal transition">
                        {post.title}
                      </Link>
                    </h4>

                    <p className="text-xs text-textSecondary line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-borderLight/60 mt-4 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-textSecondary">{post.author}</span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-brandTeal hover:underline pt-2"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
