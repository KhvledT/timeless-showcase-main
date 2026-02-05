 import { useEffect } from 'react';
 import Lenis from '@studio-freight/lenis';
 
 let lenisInstance: Lenis | null = null;
 
 export const useLenis = () => {
   useEffect(() => {
     // Check for reduced motion preference
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     
     if (prefersReducedMotion) {
       return;
     }
 
     if (!lenisInstance) {
       lenisInstance = new Lenis({
         duration: 1.2,
         easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
         orientation: 'vertical',
         gestureOrientation: 'vertical',
         smoothWheel: true,
         wheelMultiplier: 1,
         touchMultiplier: 2,
       });
 
       function raf(time: number) {
         lenisInstance?.raf(time);
         requestAnimationFrame(raf);
       }
 
       requestAnimationFrame(raf);
     }
 
     return () => {
       // Cleanup on unmount if needed
     };
   }, []);
 
   return lenisInstance;
 };
 
 export const getLenis = () => lenisInstance;

 export { lenisInstance };