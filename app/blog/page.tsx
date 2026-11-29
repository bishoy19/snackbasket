import type { Metadata } from 'next';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { PageIntro } from '@/components/ui/PageIntro';
import { ARTICLES } from '@/helpers/catalog/catalog.seed';

export const metadata: Metadata = {
  title: 'The snack journal',
};

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-[6%] py-10 md:px-[5%] md:py-12 lg:py-[70px]">
      <PageIntro
        eyebrow="SMALL STORIES. GOOD COMPANY."
        title="The snack journal."
        description="A little inspiration for your everyday."
      />

      <div className="grid grid-cols-1 gap-[30px] md:grid-cols-3 md:gap-[17px] lg:gap-7">
        {ARTICLES.map((article) => (
          <ArticleCard
            key={article.slug}
            article={article}
            headingLevel="h2"
          />
        ))}
      </div>
    </section>
  );
}
