import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
const inter=Inter({subsets:["latin"],variable:"--font-inter"});
const playfair=Playfair_Display({subsets:["latin"],variable:"--font-playfair"});
export const metadata: Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title:{default:"Aaharva | Authentic Indian Restaurant in Plano, TX",template:"%s | Aaharva"},description:"Enjoy authentic Indian cuisine in Plano, Texas. Order curries, biryani, tandoori favorites and fresh breads for pickup.",keywords:["Indian restaurant Plano","Indian food Plano TX","biryani Plano","Indian takeout"],openGraph:{title:"Aaharva Authentic Indian Kitchen",description:"Tradition, served with warmth in Plano, Texas.",type:"website",locale:"en_US"},alternates:{canonical:"/"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${inter.variable} ${playfair.variable}`}>{children}</body></html>}
