 import { useEffect, useRef } from 'react';
 import { motion } from 'framer-motion';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 import heroWatch from '@/assets/hero-watch.jpg';
 
 gsap.registerPlugin(ScrollTrigger);
 
 export const Hero = () => {
   const sectionRef = useRef<HTMLElement>(null);
   const imageRef = useRef<HTMLDivElement>(null);
   const headingRef = useRef<HTMLHeadingElement>(null);
   const subheadingRef = useRef<HTMLParagraphElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     const section = sectionRef.current;
     const image = imageRef.current;
     const heading = headingRef.current;
     const subheading = subheadingRef.current;
 
     if (!section || !image || !heading || !subheading) return;
 
     // Initial animation timeline
     const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
 
     tl.fromTo(
       image,
       { scale: 1.3, opacity: 0 },
       { scale: 1, opacity: 1, duration: 2 }
     )
       .fromTo(
         heading,
         { y: 100, opacity: 0 },
         { y: 0, opacity: 1, duration: 1.2 },
         '-=1.5'
       )
       .fromTo(
         subheading,
         { y: 50, opacity: 0 },
         { y: 0, opacity: 1, duration: 1 },
         '-=0.8'
       );
 
     // Parallax scroll effect
     gsap.to(image, {
       yPercent: 30,
       ease: 'none',
       scrollTrigger: {
         trigger: section,
         start: 'top top',
         end: 'bottom top',
         scrub: true,
       },
     });
 
     // Fade out on scroll
     gsap.to([heading, subheading], {
       opacity: 0,
       y: -50,
       ease: 'none',
       scrollTrigger: {
         trigger: section,
         start: 'top top',
         end: '50% top',
         scrub: true,
       },
     });
 
     return () => {
       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
     };
   }, []);
 
   return (
     <section
       ref={sectionRef}
       className="relative h-screen w-full overflow-hidden"
     >
       {/* Background Image */}
       <div
         ref={imageRef}
         className="absolute inset-0 w-full h-full"
       >
         <img
           src={heroWatch}
           alt="Luxury timepiece"
           className="w-full h-full object-cover object-center"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
         <div className="absolute inset-0 bg-background/30" />
       </div>
 
       {/* Content */}
       <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
         <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 2.5, duration: 0.8 }}
           className="subheading-elegant mb-6"
         >
           Since 1892
         </motion.p>
 
         <h1
           ref={headingRef}
           className="hero-display text-foreground mb-8"
         >
           <span className="block">Masters of</span>
           <span className="block text-primary italic">Time</span>
         </h1>
 
         <p
           ref={subheadingRef}
           className="body-elegant text-center max-w-xl"
         >
           Crafting exceptional timepieces that transcend generations
         </p>
 
         <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 3, duration: 1 }}
           className="absolute bottom-12 scroll-indicator"
         >
           <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
             Scroll
           </span>
         </motion.div>
       </div>
     </section>
   );
 };