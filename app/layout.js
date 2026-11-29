import './globals.css';
import {StoreProvider,Shell} from '../components/store';
export const metadata={title:{default:'SnackBasket | A little good in every bite',template:'%s | SnackBasket'},description:'Independent educational Next.js snack store project. Preview catalog, cart, wishlist and a Sequelize/MySQL backend.'};
export default function RootLayout({children}){return <html lang="en"><body><StoreProvider><Shell>{children}</Shell></StoreProvider></body></html>;}
