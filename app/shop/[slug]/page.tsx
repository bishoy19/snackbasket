import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailView } from '@/components/catalog/ProductDetailView';
import { PRODUCTS } from '@/helpers/catalog/catalog.seed';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.slug === slug);
  return { title: product?.name ?? 'Snack not found' };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  if (!PRODUCTS.some((item) => item.slug === slug)) {
    notFound();
  }
  return <ProductDetailView slug={slug} />;
}
