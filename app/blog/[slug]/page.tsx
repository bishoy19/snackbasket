import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  formatArticleDate,
  getSwatchBgClass,
} from '@/helpers/catalog/catalog.schema';
import { ARTICLES } from '@/helpers/catalog/catalog.seed';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);
  return { title: article?.title ?? 'Article not found' };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const article = ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    notFound();
  }

  const bgClass = getSwatchBgClass(article.color);

  return (
    <article className="mx-auto max-w-[930px] px-[6%] py-10 md:px-[7%] md:py-12 lg:py-[70px]">
      <Link
        href="/blog"
        className="border-b border-brand-green pb-[5px] whitespace-nowrap text-[12px]"
      >
        ← The snack journal
      </Link>

      <div className="mt-9 mb-8 md:mb-11">
        <div className="mb-3 text-[8px] font-bold tracking-[1.5px] uppercase sm:text-[10px] sm:tracking-[2px]">
          {article.category}
        </div>
        <h1 className="mb-4 text-[41px] font-medium leading-[1.12] tracking-[-0.05em] md:text-[50px]">
          {article.title}
        </h1>
        <small className="text-[11px] text-muted">
          {formatArticleDate(article.date)} · Original sample article
        </small>
      </div>

      <div
        className={`grid h-[230px] place-items-center rounded-[7px] sm:h-[300px] ${bgClass}`}
      >
        <img
          src={`/${article.emoji}.svg`}
          alt=""
          className="h-[170px] w-[170px] object-contain"
        />
      </div>

      {article.body.map((paragraph) => (
        <p
          key={paragraph}
          className="my-6 text-[15px] leading-[1.9] text-muted"
        >
          {paragraph}
        </p>
      ))}

      <Link
        href="/shop"
        className="mt-5 inline-flex min-h-[49px] items-center justify-between gap-5 rounded-[4px] border border-brand-green bg-brand-green px-[23px] py-[15px] text-[12px] font-semibold text-[#fffbee] transition-colors hover:bg-brand-green-hover sm:gap-8"
      >
        Find your next favorite ↗
      </Link>
    </article>
  );
}
