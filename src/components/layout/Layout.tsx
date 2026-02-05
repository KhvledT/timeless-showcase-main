 import { ReactNode, useEffect } from 'react';
 import { useLocation } from 'react-router-dom';
 import { Header } from './Header';
 import { Footer } from './Footer';
 import { useLenis, getLenis } from '@/hooks/useLenis';
 
 interface LayoutProps {
   children: ReactNode;
 }
 
 export const Layout = ({ children }: LayoutProps) => {
   useLenis();
   const location = useLocation();
 
   // Scroll to top on route change
   useEffect(() => {
     const lenis = getLenis();
     if (lenis) {
       // Use Lenis to scroll to top immediately when route changes
       lenis.scrollTo(0, { immediate: true });
     } else {
       // Fallback to regular scroll if Lenis is not initialized
       window.scrollTo(0, 0);
     }
   }, [location.pathname]);
 
   return (
     <div className="relative min-h-screen flex flex-col">
       {/* Grain overlay for texture */}
       <div className="grain-overlay" />
       
       <Header />
       
       <main className="flex-1">
         {children}
       </main>
       
       <Footer />
     </div>
   );
 };