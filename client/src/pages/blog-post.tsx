import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Calendar, Clock, Tag, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import type { BlogPost } from "@shared/schema";

function BlogPostPage() {
  const { slug } = useParams() as { slug: string };
  
  const { data: post, isLoading, error } = useQuery<BlogPost>({
    queryKey: ['/api/blog/posts', slug],
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-cyan-500 border-r-transparent"></div>
            <p className="mt-4 text-gray-400">Loading blog post...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-red-400 mb-4">
            Blog Post Not Found
          </h1>
          <p className="text-gray-400 mb-8">
            The blog post you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/blog">
            <button 
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
              data-testid="back-to-blog-btn"
            >
              ← Back to Blog
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Navigation */}
      <div className="py-8 bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-6">
          <Link href="/blog">
            <button 
              className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors duration-200"
              data-testid="back-to-blog-link"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </button>
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="container mx-auto px-6 py-16 max-w-4xl">
        {/* Header */}
        <header className="mb-12">
          <h1 
            className="text-4xl md:text-5xl font-bold text-cyan-400 mb-6 leading-tight"
            data-testid="post-title"
          >
            {post.title}
          </h1>
          
          <div className="flex items-center text-gray-400 mb-6">
            <Calendar className="w-5 h-5 mr-2" />
            <span data-testid="post-date">
              {post.createdAt ? format(new Date(post.createdAt), 'MMMM dd, yyyy') : 'No date'}
            </span>
            <Clock className="w-5 h-5 ml-6 mr-2" />
            <span>5 min read</span>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="flex items-center flex-wrap gap-2">
              <Tag className="w-5 h-5 text-gray-400" />
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-700 text-cyan-400 px-3 py-2 rounded-full text-sm border border-gray-600"
                  data-testid={`post-tag-${index}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Content */}
        <div 
          className="prose prose-invert prose-cyan max-w-none"
          data-testid="post-content"
        >
          <div 
            className="text-gray-300 leading-relaxed text-lg"
            style={{ whiteSpace: 'pre-wrap' }}
          >
            {post.content}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-700">
          <div className="text-center">
            <p className="text-gray-400 mb-4">
              Enjoyed this article? Check out more DevOps insights!
            </p>
            <Link href="/blog">
              <button 
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
                data-testid="more-posts-btn"
              >
                More Blog Posts
              </button>
            </Link>
          </div>
        </footer>
      </article>
    </div>
  );
}

export default BlogPostPage;