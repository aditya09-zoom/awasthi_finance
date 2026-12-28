import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import Reveal from '@/components/common/Reveal';
import { formatBlogDate, formatBlogDateShort } from '@/data/blogs';

export default function BlogCard({
  post,
  index = 0,
  priority = false,
  wideOnMobile = false,
}) {
  const shortTime = (post.readingTime || '').replace(' read', '');

  return (
    <Reveal delay={Math.min(index, 5) * 0.05} className="h-full min-w-0">
      <BorderBeamCard
        as="article"
        duration={9.5}
        delay={-(index * 1.4)}
        borderWidth={1.5}
        className={`h-full min-w-0 flex ${
          wideOnMobile ? 'flex-row md:flex-col' : 'flex-col'
        }`}
      >
      {/* Topic-Specific Cover Image */}
      <Link
        href={`/blog/${post.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={`block overflow-hidden bg-slate-100 shrink-0 ${
          wideOnMobile
            ? 'w-[40%] sm:w-[38%] md:w-full min-h-[118px] md:min-h-0 aspect-[4/3] md:aspect-[16/9]'
            : 'w-full aspect-[16/10] sm:aspect-[16/9]'
        }`}
      >
        <ImageSkeleton
          src={post.coverImage}
          alt=""
          width={1200}
          height={675}
          priority={priority}
          sizes={
            wideOnMobile
              ? '(max-width: 767px) 42vw, 33vw'
              : '(max-width: 767px) 50vw, (max-width: 1279px) 50vw, 33vw'
          }
          wrapperClassName="w-full h-full"
          className="group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Card Content */}
      <div className="min-w-0 p-3 sm:p-5 lg:p-6 flex flex-col flex-1">
        {/* Compact Single-Line Meta Row on Mobile */}
        <div className="flex items-center gap-x-2 sm:gap-x-3 text-[10px] sm:text-xs font-medium text-slatepro mb-1.5 sm:mb-2.5 whitespace-nowrap overflow-hidden">
          <span className="inline-flex items-center gap-1 shrink-0">
            <Calendar
              className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-dark shrink-0"
              aria-hidden="true"
            />
            <time dateTime={post.publishedDate} className="sm:hidden">
              {formatBlogDateShort(post.publishedDate)}
            </time>
            <time dateTime={post.publishedDate} className="hidden sm:inline">
              {formatBlogDate(post.publishedDate)}
            </time>
          </span>
          <span className="text-slate-300 sm:hidden" aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Clock
              className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-dark shrink-0"
              aria-hidden="true"
            />
            <span className="sm:hidden">{shortTime}</span>
            <span className="hidden sm:inline">{post.readingTime}</span>
          </span>
        </div>

        {/* Aligned Title */}
        <h2
          className={`font-heading font-bold text-navy group-hover:text-navy-light leading-[1.3] sm:leading-snug line-clamp-2 sm:line-clamp-3 ${
            wideOnMobile
              ? 'text-[13px] sm:text-base lg:text-lg'
              : 'text-[13px] sm:text-base lg:text-lg min-h-[2.6em] sm:min-h-0'
          }`}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="focus-visible:outline-none break-words"
          >
            {post.title}
          </Link>
        </h2>

        {/* Compact Excerpt */}
        <p className="text-[11px] sm:text-sm text-slatepro leading-[1.45] sm:leading-relaxed mt-1.5 sm:mt-2.5 line-clamp-2 sm:line-clamp-3 flex-1 break-words">
          {post.excerpt}
        </p>

        {/* Baseline-Aligned Read More Footer */}
        <div className="mt-2.5 sm:mt-5 pt-2 sm:pt-4 border-t border-slate-100">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-bold text-navy group-hover:text-gold-dark transition-colors min-h-[28px] sm:min-h-[32px]"
          >
            <span>
              Read More
              <span className="sr-only"> about {post.title}</span>
            </span>
            <ArrowRight
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-dark group-hover:translate-x-1 transition-transform shrink-0"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
      </BorderBeamCard>
    </Reveal>
  );
}
