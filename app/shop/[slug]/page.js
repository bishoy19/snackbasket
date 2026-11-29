import {notFound} from 'next/navigation';import {products} from '../../../lib/catalog.mjs';import ProductDetail from '../../../components/product-detail';
export async function generateMetadata({params}){const {slug}=await params;const p=products.find(p=>p.slug===slug);return {title:p?.name||'Snack not found'};}
export default async function Page({params}){const {slug}=await params;if(!products.some(p=>p.slug===slug))notFound();return <ProductDetail slug={slug}/>;}
