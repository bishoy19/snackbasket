import {z} from 'zod';
export const registerSchema=z.object({name:z.string().trim().min(2).max(100),email:z.email().max(254).transform(s=>s.toLowerCase()),password:z.string().min(12).max(72)});
export const loginSchema=z.object({email:z.email().max(254).transform(s=>s.toLowerCase()),password:z.string().min(1).max(72)});
export const addressSchema=z.object({name:z.string().trim().min(2).max(100),line1:z.string().trim().min(4).max(200),city:z.string().trim().min(2).max(100),postalCode:z.string().trim().min(2).max(20),country:z.string().trim().min(2).max(80),phone:z.string().trim().min(6).max(30)});
export const checkoutSchema=z.object({items:z.array(z.object({productId:z.number().int().positive(),quantity:z.number().int().min(1).max(20)})).min(1).max(50).refine(a=>new Set(a.map(i=>i.productId)).size===a.length,'Duplicate products are not allowed'),address:addressSchema,idempotencyKey:z.uuid()});
export const contactSchema=z.object({name:z.string().trim().min(2).max(100),email:z.email().max(254),message:z.string().trim().min(10).max(3000)});
