 import { useEffect, useRef } from 'react';
 import { Link } from 'react-router-dom';
 import { motion } from 'framer-motion';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 import { watches, collections } from '@/data/watches';
 
 gsap.registerPlugin(ScrollTrigger);
 
 const Collection = () => {
   const heroRef = useRef<HTMLElement>(null);
   const gridRef = useRef<HTMLDivElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     // Hero animation
     gsap.fromTo(
       heroRef.current,
       { opacity: 0 },
       { opacity: 1, duration: 1, ease: 'power2.out' }
     );
 
     // Cards animation
     const cards = gridRef.current?.querySelectorAll('.collection-card');
     if (cards) {
       gsap.fromTo(
         cards,
         { opacity: 0, y: 80 },
         {
           opacity: 1,
           y: 0,
           stagger: 0.15,
           duration: 1,
           ease: 'power3.out',
           scrollTrigger: {
             trigger: gridRef.current,
             start: 'top 80%',
           },
         }
       );
     }
 
     return () => {
       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
     };
   }, []);
 
   return (
     <>
       {/* Hero Section */}
       <section
         ref={heroRef}
         className="relative min-h-[60vh] flex items-center justify-center pt-24 bg-background"
       >
         <div className="container-luxury text-center">
           <motion.p
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="subheading-elegant mb-6"
           >
             The Collection
           </motion.p>
           
           <motion.h1
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="hero-display text-foreground mb-8"
           >
             Timepieces of<br />
             <span className="text-primary italic">Distinction</span>
           </motion.h1>
           
           <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.6 }}
             className="body-elegant mx-auto"
           >
             Each watch in our collection represents the pinnacle of horological artistry
           </motion.p>
         </div>
       </section>
 
       {/* Collection Grid */}
       <section className="section-luxury bg-secondary">
         <div className="container-luxury">
           {/* Categories */}
           <div className="flex justify-center gap-8 mb-16">
             {collections.map((collection) => (
               <button
                 key={collection.id}
                 className="nav-link"
               >
                 {collection.name}
               </button>
             ))}
           </div>
 
           {/* Grid */}
           <div
             ref={gridRef}
             className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
           >
             {watches.map((watch, index) => (
               <motion.div
                 key={watch.id}
                 className="collection-card"
                 whileHover={{ y: -10 }}
                 transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
               >
                 <Link
                   to={`/watch/${watch.slug}`}
                   className="block group"
                 >
                   <div className="grid lg:grid-cols-2 gap-6 bg-card p-6 lg:p-8 border border-border hover:border-primary/30 transition-colors duration-500">
                     {/* Image */}
                     <div className="relative aspect-square overflow-hidden">
                       <motion.img
                         src={watch.image}
                         alt={watch.name}
                         className="w-full h-full object-cover"
                         whileHover={{ scale: 1.05 }}
                         transition={{ duration: 0.6 }}
                       />
                     </div>
 
                     {/* Info */}
                     <div className="flex flex-col justify-center">
                       <p className="subheading-elegant mb-3">
                         {watch.collection}
                       </p>
                       <h2 className="font-display text-3xl lg:text-4xl text-foreground mb-3">
                         {watch.name}
                       </h2>
                       <p className="text-muted-foreground italic mb-4">
                         {watch.tagline}
                       </p>
                       <p className="text-sm text-muted-foreground mb-6 line-clamp-3">
                         {watch.description}
                       </p>
                       
                       <div className="flex items-center justify-between">
                         <span className="text-primary font-display text-xl">
                           {watch.price}
                         </span>
                         <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
                           Discover →
                         </span>
                       </div>
                     </div>
                   </div>
                 </Link>
               </motion.div>
             ))}
           </div>
         </div>
       </section>
     </>
   );
 };
 
 export default Collection;