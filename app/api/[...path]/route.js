import {NextResponse} from 'next/server';
import bcrypt from 'bcryptjs';
import {getDb,configured} from '../../../lib/db.mjs';
import {products,calculateTotals} from '../../../lib/catalog.mjs';
import {registerSchema,loginSchema,checkoutSchema,contactSchema} from '../../../lib/validation.mjs';
import {session,createSession,clearSession} from '../../../lib/auth.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const response=(data,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store'}});
const limits=new Map();
function rateLimit(req){const now=Date.now();const key=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'local';for(const [k,v]of limits)if(v.until<now)limits.delete(k);const bucket=limits.get(key)||{count:0,until:now+60000};bucket.count++;limits.set(key,bucket);if(bucket.count>30)throw Object.assign(new Error('Too many requests. Please wait a minute.'),{status:429});}
async function route(req,ctx){
 const {path=[]}=await ctx.params;const p=path.join('/');
 try{
  if(req.method==='GET'){
   if(p==='health')return response({mode:configured()?'database':'preview',databaseConfigured:configured(),currency:'USD',payment:'demo-pay-on-delivery'});
   if(p==='products'){if(!configured())return response({products,mode:'preview'});return response({products:await getDb().Product.findAll({order:[['id','ASC']]}),mode:'database'});}
   if(p==='auth/me'){const u=await session();return response({user:u?{id:u.sub,name:u.name,email:u.email}:null});}
   if(p==='orders'){const u=await session();if(!u)return response({error:'Sign in to see your orders.'},401);const db=getDb();return response({orders:await db.Order.findAll({where:{userId:u.sub},include:[{model:db.OrderItem,as:'items'}],order:[['createdAt','DESC']]})});}
   return response({error:'Not found'},404);
  }
  if(req.method!=='POST')return response({error:'Method not allowed'},405);
  const origin=req.headers.get('origin');const expected=process.env.APP_ORIGIN||new URL(req.url).origin;
  if(!origin||origin!==expected)return response({error:'Request origin is not allowed.'},403);
  if(!req.headers.get('content-type')?.includes('application/json'))return response({error:'JSON required'},415);
  const raw=await req.text();if(Buffer.byteLength(raw)>16384)return response({error:'Request is too large'},413);
  let body;try{body=JSON.parse(raw);}catch{return response({error:'Invalid JSON'},400);}
  rateLimit(req);
  if(p==='auth/logout'){await clearSession();return response({ok:true});}
  const db=getDb();
  if(p==='auth/register'){if(!process.env.AUTH_SECRET||process.env.AUTH_SECRET.length<32)return response({error:'Configure AUTH_SECRET before creating accounts.'},503);const v=registerSchema.parse(body);if(await db.User.findOne({where:{email:v.email}}))return response({error:'Unable to create this account. Try signing in.'},409);const user=await db.User.create({name:v.name,email:v.email,passwordHash:await bcrypt.hash(v.password,12)});await createSession(user);return response({user:{id:user.id,name:user.name,email:user.email}},201);}
  if(p==='auth/login'){const v=loginSchema.parse(body);const user=await db.User.findOne({where:{email:v.email}});if(!user||!await bcrypt.compare(v.password,user.passwordHash))return response({error:'Email or password is incorrect.'},401);await createSession(user);return response({user:{id:user.id,name:user.name,email:user.email}});}
  if(p==='contact'){const v=contactSchema.parse(body);await db.Contact.create(v);return response({ok:true,message:'Your message has been saved in this project database. No email was sent.'},201);}
  if(p==='orders'){
   const u=await session();if(!u)return response({error:'Please sign in before checking out.'},401);
   const v=checkoutSchema.parse(body);
   const order=await db.sequelize.transaction(async t=>{
    const prior=await db.Order.findOne({where:{idempotencyKey:v.idempotencyKey},transaction:t});
    if(prior){if(prior.userId!==Number(u.sub))throw Object.assign(new Error('Invalid checkout request'),{status:409});return prior;}
    const lines=[];
    for(const item of [...v.items].sort((a,b)=>a.productId-b.productId)){
     const product=await db.Product.findByPk(item.productId,{transaction:t,lock:t.LOCK.UPDATE});
     if(!product||product.stock<item.quantity)throw Object.assign(new Error('An item is no longer available in the requested quantity. Refresh your basket.'),{status:409});
     lines.push({productId:product.id,name:product.name,priceCents:product.priceCents,quantity:item.quantity});
     await product.decrement('stock',{by:item.quantity,transaction:t});
    }
    const totals=calculateTotals(lines);const order=await db.Order.create({...totals,userId:Number(u.sub),idempotencyKey:v.idempotencyKey,shippingAddress:v.address},{transaction:t});
    await db.OrderItem.bulkCreate(lines.map(i=>({...i,orderId:order.id})),{transaction:t});return order;
   });
   return response({order:{id:order.id,totalCents:order.totalCents,status:order.status},notice:'Demo order only. No payment was taken and no shipment will be made.'},201);
  }
  return response({error:'Not found'},404);
 }catch(e){if(e.name==='ZodError')return response({error:e.issues.map(i=>i.message).join(' ')},400);if(e.name==='SequelizeUniqueConstraintError')return response({error:'This request already exists. Check your account before retrying.'},409);if(e.status)return response({error:e.message},e.status);return response({error:'The database could not complete the request. Check configuration and migrations; no success has been confirmed.'},503);}
}
export const GET=route;export const POST=route;
