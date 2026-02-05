 import { useEffect, useRef } from 'react';
 import { Link } from 'react-router-dom';
 import { motion } from 'framer-motion';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 import { watches } from '@/data/watches';
 import { ArrowRight } from 'lucide-react';
 
 gsap.registerPlugin(ScrollTrigger);
 
 export const FeaturedCollection = () => {
   const sectionRef = useRef<HTMLElement>(null);
   const cardsRef = useRef<HTMLDivElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     const cards = cardsRef.current?.querySelectorAll('.watch-card-item');
     if (!cards) return;
 
     gsap.fromTo(
       cards,
       { opacity: 0, y: 100 },
       {
         opacity: 1,
         y: 0,
         stagger: 0.2,
         duration: 1,
         ease: 'power3.out',
         scrollTrigger: {
           trigger: sectionRef.current,
           start: 'top 70%',
           toggleActions: 'play none none reverse',
         },
       }
     );
 
     return () => {
       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
     };
   }, []);
 
   const featuredWatches = watches.slice(0, 3);
 
   return (
     <section ref={sectionRef} className="section-luxury bg-secondary">
       <div className="container-luxury">
         {/* Section Header */}
         <div className="text-center mb-16 lg:mb-24">
           <p className="subheading-elegant mb-4">The Collection</p>
           <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
             Exceptional Timepieces
           </h2>
           <p className="body-elegant mx-auto">
             Discover our curated selection of masterfully crafted watches
           </p>
         </div>
 
         {/* Watch Cards */}
         <div
           ref={cardsRef}
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
         >
           {featuredWatches.map((watch) => (
             <motion.div
               key={watch.id}
               className="watch-card-item"
               whileHover={{ y: -10 }}
               transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
             >
               <Link
                 to={`/watch/${watch.slug}`}
                 className="block group"
               >
                 {/* Image */}
                 <div className="relative aspect-[3/4] overflow-hidden bg-card mb-6">
                   <motion.img
                     src={watch.image}
                     alt={watch.name}
                     className="w-full h-full object-cover object-center"
                     whileHover={{ scale: 1.05 }}
                     transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 </div>
 
                 {/* Info */}
                 <div className="text-center">
                   <p className="text-xs tracking-[0.2em] uppercase text-primary mb-2">
                     {watch.collection}
                   </p>
                   <h3 className="font-display text-2xl text-foreground mb-2">
                     {watch.name}
                   </h3>
                   <p className="text-muted-foreground text-sm italic">
                     {watch.tagline}
                   </p>
                 </div>
               </Link>
             </motion.div>
           ))}
         </div>
 
         {/* View All Link */}
         <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
           className="text-center mt-16"
         >
           <Link
             to="/collection"
             className="inline-flex items-center gap-3 group"
           >
             <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
               View Full Collection
             </span>
             <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-2 transition-transform" />
           </Link>
         </motion.div>
       </div>
     </section>
   );
 };