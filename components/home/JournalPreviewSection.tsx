import Link from 'next/link';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { ARTICLES } from '@/helpers/catalog/catalog.seed';

export function JournalPreviewSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
      <div className="mb-9 flex items-start justify-between gap-3 md:items-end md:gap-6">
        <div>
          <div className="mb-3 flex items-center gap-2 text-[8px] font-bold tracking-[1.5px] uppercase sm:text-[10px] sm:tracking-[2px]">
            A LITTLE SOMETHING TO READ
          </div>
          <h2 className="text-[26px] font-medium leading-[1.12] tracking-[-0.05em] md:text-[28px] lg:text-[32px]">
            The snack journal.
          </h2>
        </div>
        <Link
          href="/blog"
          className="mt-6 border-b border-brand-green pb-[5px] whitespace-nowrap text-[9px] sm:mt-0 sm:text-[12px]"
        >
          All stories ↗
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-[30px] md:grid-cols-3 md:gap-[17px] lg:gap-7">
        {ARTICLES.map((article) => (
          <ArticleCard
            key={article.slug}
            article={article}
            headingLevel="h3"
          />
        ))}
      </div>
    </section>
  );
}
