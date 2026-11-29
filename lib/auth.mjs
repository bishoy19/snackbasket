import {SignJWT,jwtVerify} from 'jose';
import {cookies} from 'next/headers';
const key=()=>{if(!process.env.AUTH_SECRET||process.env.AUTH_SECRET.length<32)throw Object.assign(new Error('Set AUTH_SECRET to a random value of at least 32 characters.'),{status:503});return new TextEncoder().encode(process.env.AUTH_SECRET);};
export async function session(){const token=(await cookies()).get('snack-session')?.value;if(!token)return null;try{return (await jwtVerify(token,key(),{issuer:'snackbasket',audience:'snackbasket-user',algorithms:['HS256']})).payload;}catch{return null;}}
export async function createSession(user){const token=await new SignJWT({name:user.name,email:user.email}).setProtectedHeader({alg:'HS256'}).setSubject(String(user.id)).setIssuer('snackbasket').setAudience('snackbasket-user').setIssuedAt().setExpirationTime('7d').sign(key());(await cookies()).set('snack-session',token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:604800});}
export async function clearSession(){(await cookies()).delete('snack-session');}
