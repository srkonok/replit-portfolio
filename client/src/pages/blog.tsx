import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Calendar, Clock, Tag } from "lucide-react";
import { format } from "date-fns";
import type { BlogPost } from "@shared/schema";

function BlogPage() {
  const { data: posts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog/posts'],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-cyan-500 border-r-transparent"></div>
            <p className="mt-4 text-gray-400">Loading blog posts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Header */}
      <div className="py-20 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            DevOps & Cloud Blog
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Insights, tutorials, and best practices for AWS cloud engineering, DevOps automation, 
            and modern software development workflows.
          </p>
        </div>
      </div>

      {/* Blog Posts */}
      <div className="container mx-auto px-6 py-16">
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold text-gray-400 mb-4">
              No blog posts yet
            </h2>
            <p className="text-gray-500">
              Check back soon for insights on cloud engineering and DevOps!
            </p>
          </div>
        ) : (
          <div className="grid gap-8 max-w-4xl mx-auto">
            {posts.map((post) => (
              <article 
                key={post.id}
                className="bg-gray-800 rounded-lg border border-gray-700 hover:border-cyan-500 transition-colors duration-300 overflow-hidden"
                data-testid={`blog-post-${post.id}`}
              >
                <div className="p-8">
                  <div className="flex items-center text-sm text-gray-400 mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span data-testid={`blog-date-${post.id}`}>
                      {post.createdAt ? format(new Date(post.createdAt), 'MMMM dd, yyyy') : 'No date'}
                    </span>
                    <Clock className="w-4 h-4 ml-6 mr-2" />
                    <span>5 min read</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 
                      className="text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition-colors duration-200 mb-4 cursor-pointer"
                      data-testid={`blog-title-${post.id}`}
                    >
                      {post.title}
                    </h2>
                  </Link>

                  <p 
                    className="text-gray-300 mb-6 leading-relaxed"
                    data-testid={`blog-excerpt-${post.id}`}
                  >
                    {post.excerpt}
                  </p>

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex items-center flex-wrap gap-2 mb-6">
                      <Tag className="w-4 h-4 text-gray-400" />
                      {post.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-gray-700 text-cyan-400 px-3 py-1 rounded-full text-sm border border-gray-600"
                          data-testid={`blog-tag-${post.id}-${index}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <Link href={`/blog/${post.slug}`}>
                    <button 
                      className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200"
                      data-testid={`blog-read-more-${post.id}`}
                    >
                      Read Full Article 
                      <span className="ml-2">→</span>
                    </button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogPage;