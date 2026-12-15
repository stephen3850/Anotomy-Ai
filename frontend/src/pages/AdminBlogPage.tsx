import React, { useState } from 'react';
import { BookOpen, Plus, Trash2, Edit3, CheckCircle2, Sparkles } from 'lucide-react';
import { INITIAL_BLOG_POSTS, BlogPost, BLOG_CATEGORIES } from '../services/blogData';

export const AdminBlogPage: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Human Anatomy');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newPost: BlogPost = {
      id: `post-${Date.now()}`,
      slug: slug || title.toLowerCase().replace(/\s+/g, '-'),
      title,
      excerpt: excerpt || title,
      content,
      category,
      author: 'Admin Editor',
      authorRole: 'Medical Education Specialist',
      publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: '5 min read',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Vagus_nerve.svg',
      tags: [category, 'Anatomy'],
      references: [{ title: 'OpenStax Anatomy and Physiology 2e', authors: 'Betts et al.', year: 2022 }],
      topicToGenerate: title,
      status: 'Published',
    };

    setPosts([newPost, ...posts]);
    setIsEditing(false);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setContent('');
  };

  const handleDeletePost = (id: string) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-textPrimary">Blog CMS & Article Manager</h1>
          <p className="text-xs text-textSecondary">Create, edit, publish, and delete educational blog articles.</p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-brandTeal hover:bg-brandTeal-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition flex items-center space-x-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>New Blog Article</span>
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSaveArticle} className="bg-white border border-borderLight rounded-3xl p-6 space-y-4 shadow-card-soft">
          <h2 className="text-lg font-bold text-textPrimary">Create New Educational Article</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Article Title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-pageBg border border-borderLight p-3 rounded-xl text-xs focus:outline-none"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-pageBg border border-borderLight p-3 rounded-xl text-xs focus:outline-none"
            >
              {BLOG_CATEGORIES.filter((c) => c !== 'All Articles').map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <textarea
            placeholder="Short Excerpt..."
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="w-full bg-pageBg border border-borderLight p-3 rounded-xl text-xs focus:outline-none h-20"
          />

          <textarea
            required
            placeholder="Article Content (Markdown supported)..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-pageBg border border-borderLight p-3 rounded-xl text-xs focus:outline-none h-44"
          />

          <button type="submit" className="bg-brandTeal text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md">
            Publish Article
          </button>
        </form>
      )}

      <div className="bg-white border border-borderLight rounded-3xl p-6 space-y-4 shadow-card-soft">
        <h2 className="text-base font-bold text-textPrimary">Published Articles ({posts.length})</h2>

        <div className="divide-y divide-borderLight text-xs">
          {posts.map((p) => (
            <div key={p.id} className="py-4 flex items-center justify-between">
              <div>
                <span className="font-bold text-brandTeal text-[10px] uppercase tracking-wider">{p.category}</span>
                <h3 className="font-bold text-textPrimary text-sm">{p.title}</h3>
                <p className="text-textSecondary text-[11px]">{p.publishedAt} • {p.author}</p>
              </div>

              <button
                onClick={() => handleDeletePost(p.id)}
                className="p-2 text-textSecondary hover:text-rose-600 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
