import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Calendar, User, ArrowLeft, Sparkles, Share2, FileText } from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { INITIAL_BLOG_POSTS } from '../services/blogData';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === slug) || INITIAL_BLOG_POSTS[0];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <SEO title={post.title} description={post.excerpt} />

      {/* Back Link */}
      <Link to="/blog" className="inline-flex items-center space-x-2 text-xs font-bold text-brandTeal hover:underline">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Blog Articles</span>
      </Link>

      {/* Header */}
      <div className="space-y-4">
        <span className="bg-softTeal text-brandTeal text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block">
          {post.category}
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-textPrimary leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs text-textSecondary pt-2 border-b border-borderLight pb-4">
          <div className="flex items-center space-x-1.5">
            <User className="w-4 h-4 text-brandTeal" />
            <span className="font-bold text-textPrimary">{post.author}</span>
            <span>({post.authorRole})</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{post.publishedAt}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="h-96 w-full rounded-3xl overflow-hidden shadow-card-hover border border-borderLight">
        <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
      </div>

      {/* Main Body Layout */}
      <div className="bg-white border border-borderLight rounded-3xl p-8 sm:p-12 space-y-8 shadow-card-soft">
        <div className="prose max-w-none text-textPrimary leading-relaxed space-y-6 text-sm sm:text-base">
          {post.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('###')) {
              return (
                <h3 key={index} className="text-xl font-extrabold text-textPrimary mt-6 mb-3 border-b border-borderLight pb-2">
                  {paragraph.replace('###', '').trim()}
                </h3>
              );
            }
            return <p key={index} className="text-textSecondary leading-relaxed">{paragraph}</p>;
          })}
        </div>

        {/* References */}
        {post.references && post.references.length > 0 && (
          <div className="pt-6 border-t border-borderLight space-y-2 text-xs text-textSecondary">
            <h4 className="font-bold uppercase tracking-wider text-textPrimary">Verified Educational References</h4>
            <ul className="list-disc list-inside space-y-1">
              {post.references.map((ref, idx) => (
                <li key={idx}><strong>{ref.title}</strong> — {ref.authors} ({ref.year})</li>
              ))}
            </ul>
          </div>
        )}

        {/* Call To Action: Turn into Flashcards */}
        <div className="bg-gradient-to-r from-softTeal to-white border border-brandTeal/40 rounded-2xl p-6 sm:p-8 space-y-4 text-center">
          <div className="w-12 h-12 bg-brandTeal text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-textPrimary">Turn What You've Learned Into Flashcards</h3>
          <p className="text-xs sm:text-sm text-textSecondary max-w-md mx-auto">
            Generate an interactive AI flashcard deck for <strong>{post.topicToGenerate || post.title}</strong> in seconds.
          </p>
          <button
            onClick={() => navigate(`/generate?topic=${encodeURIComponent(post.topicToGenerate || post.title)}`)}
            className="bg-brandTeal hover:bg-brandTeal-600 text-white font-bold text-xs px-8 py-3.5 rounded-xl shadow-md transition inline-flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Flashcards for {post.topicToGenerate || post.title}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
