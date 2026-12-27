'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import BlogCard from '@/components/blog/BlogCard';

/**
 * Clean, distraction-free Blog Listing Grid (no filters, no search bar, no sidebar).
 * Shows 2 columns on mobile, 2 on tablet, and 3 on desktop.
 * Automatically activates "Load More Articles" when published count exceeds `initialCount`.
 */
export default function BlogListingClient({ posts = [], initialCount = 12, pageSize = 6 }) {
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const visiblePosts = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8 items-stretch">
        {visiblePosts.map((post, idx) => (
          <BlogCard key={post.id} post={post} index={idx} priority={idx < 2} />
        ))}
      </div>

      {hasMore && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => Math.min(prev + pageSize, posts.length))}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold text-sm sm:text-base shadow-card transition-colors min-h-[48px]"
          >
            <span>Load More Articles</span>
            <ChevronDown className="w-4 h-4 text-gold" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
