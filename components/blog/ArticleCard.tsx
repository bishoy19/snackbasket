import Link from 'next/link';
import { getSwatchBgClass } from '@/helpers/catalog/catalog.schema';
import type { Article } from '@/types/domain';

interface ArticleCardProps {
  article: Article;
  headingLevel?: 'h2' | 'h3';
}

export function ArticleCard({
  article,
  headingLevel = 'h3',
}: ArticleCardProps) {
  const Heading = headingLevel;
  const bgClass = getSwatchBgClass(article.color);

  return (
    <Link href={`/blog/${article.slug}`} className="block group">
      <div
        className={`mb-[15px] grid h-[220px] place-items-center rounded-[6px] md:mb-5 md:h-[170px] lg:h-[230px] ${bgClass}`}
      >
        <img
          src={`/${article.emoji}.svg`}
          alt=""
          className="h-[140px] w-[140px] object-contain"
        />
      </div>
      <small className="text-[9px] uppercase tracking-[1.5px]">
        {article.category}
      </small>
      <Heading className="my-2 text-[21px] font-medium tracking-[-0.6px] md:text-[16px] lg:text-[19px]">
        {article.title} <span className="float-right">↗</span>
      </Heading>
      <p className="text-[12px] leading-[1.7] text-muted md:text-[11px] lg:text-[12px]">
        {article.excerpt}
      </p>
    </Link>
  );
}
