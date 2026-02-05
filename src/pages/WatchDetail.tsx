 import { useEffect, useRef } from 'react';
 import { useParams, Link } from 'react-router-dom';
 import { motion } from 'framer-motion';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 import { watches } from '@/data/watches';
 import { ArrowLeft } from 'lucide-react';
 import movementDetail from '@/assets/movement-detail.jpg';
 
 gsap.registerPlugin(ScrollTrigger);
 
 const WatchDetail = () => {
   const { slug } = useParams<{ slug: string }>();
   const watch = watches.find((w) => w.slug === slug);
 
   const heroRef = useRef<HTMLElement>(null);
   const specsRef = useRef<HTMLElement>(null);
   const movementRef = useRef<HTMLElement>(null);
 
   useEffect(() => {
     if (!watch) return;
 
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     // Hero parallax
     const heroImage = heroRef.current?.querySelector('.hero-image');
     if (heroImage) {
       gsap.to(heroImage, {
         yPercent: 30,
         ease: 'none',
         scrollTrigger: {
           trigger: heroRef.current,
           start: 'top top',
           end: 'bottom top',
           scrub: true,
         },
       });
     }
 
     // Specs reveal
     const specItems = specsRef.current?.querySelectorAll('.spec-item');
     if (specItems) {
       gsap.fromTo(
         specItems,
         { opacity: 0, y: 30 },
         {
           opacity: 1,
           y: 0,
           stagger: 0.1,
           duration: 0.8,
           ease: 'power3.out',
           scrollTrigger: {
             trigger: specsRef.current,
             start: 'top 70%',
           },
         }
       );
     }
 
     // Movement section pinning
     if (movementRef.current) {
       const movementImage = movementRef.current.querySelector('.movement-image');
       if (movementImage) {
         gsap.to(movementImage, {
           scale: 1.1,
           ease: 'none',
           scrollTrigger: {
             trigger: movementRef.current,
             start: 'top bottom',
             end: 'bottom top',
             scrub: true,
           },
         });
       }
     }
 
     return () => {
       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
     };
   }, [watch]);
 
   if (!watch) {
     return (
       <div className="min-h-screen flex items-center justify-center pt-24">
         <div className="text-center">
           <h1 className="font-display text-4xl text-foreground mb-4">
             Watch Not Found
           </h1>
           <Link to="/collection" className="btn-luxury inline-block">
             <span>Back to Collection</span>
           </Link>
         </div>
       </div>
     );
   }
 
   return (
     <>
       {/* Hero Section */}
       <section ref={heroRef} className="relative min-h-screen overflow-hidden">
         {/* Background Image */}
         <div className="hero-image absolute inset-0 w-full h-[120%] -top-[10%]">
           <img
             src={watch.image}
             alt={watch.name}
             className="w-full h-full object-cover object-center"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
         </div>
 
         {/* Content */}
         <div className="relative h-screen flex flex-col justify-end pb-24">
           <div className="container-luxury">
             {/* Back Link */}
             <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.5 }}
               className="absolute top-32 left-6 lg:left-12"
             >
               <Link
                 to="/collection"
                 className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
               >
                 <ArrowLeft className="w-4 h-4" />
                 <span className="text-sm tracking-widest uppercase">Collection</span>
               </Link>
             </motion.div>
 
             <motion.p
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="subheading-elegant mb-4"
             >
               {watch.collection}
             </motion.p>
 
             <motion.h1
               initial={{ opacity: 0, y: 40 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               className="hero-display text-foreground mb-4"
             >
               {watch.name}
             </motion.h1>
 
             <motion.p
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.7 }}
               className="font-display text-2xl text-primary italic mb-8"
             >
               {watch.tagline}
             </motion.p>
 
             <motion.p
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.9 }}
               className="body-elegant max-w-2xl"
             >
               {watch.description}
             </motion.p>
           </div>
         </div>
       </section>
 
       {/* Specifications Section */}
       <section ref={specsRef} className="section-luxury bg-secondary">
         <div className="container-luxury">
           <div className="text-center mb-16">
             <p className="subheading-elegant mb-4">Technical Excellence</p>
             <h2 className="font-display text-4xl md:text-5xl text-foreground">
               Specifications
             </h2>
           </div>
 
           <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12 max-w-4xl mx-auto">
             {Object.entries(watch.specs).map(([key, value]) => (
               <div key={key} className="spec-item text-center p-6 border border-border">
                 <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                   {key.replace(/([A-Z])/g, ' $1').trim()}
                 </p>
                 <p className="font-display text-xl text-foreground">
                   {value}
                 </p>
               </div>
             ))}
           </div>
 
           {/* Features */}
           <div className="mt-16 text-center">
             <p className="subheading-elegant mb-6">Features</p>
             <div className="flex flex-wrap justify-center gap-4">
               {watch.features.map((feature) => (
                 <span
                   key={feature}
                   className="px-4 py-2 border border-primary/30 text-sm text-muted-foreground"
                 >
                   {feature}
                 </span>
               ))}
             </div>
           </div>
         </div>
       </section>
 
       {/* Movement Section */}
       <section ref={movementRef} className="relative min-h-screen overflow-hidden">
         <div className="movement-image absolute inset-0">
           <img
             src={movementDetail}
             alt="Watch movement"
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-background/70" />
         </div>
 
         <div className="relative h-screen flex items-center">
           <div className="container-luxury">
             <div className="max-w-2xl">
               <p className="subheading-elegant mb-6">The Movement</p>
               <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
                 {watch.specs.movement}
               </h2>
               <p className="body-elegant mb-8">
                 At the heart of every Eternité timepiece lies a movement of extraordinary 
                 precision. Each component is hand-finished by our master watchmakers, 
                 ensuring accuracy that will endure for generations.
               </p>
               <div className="grid grid-cols-2 gap-8">
                 <div>
                   <p className="stat-number text-primary">28,800</p>
                   <p className="stat-label">Vibrations/Hour</p>
                 </div>
                 <div>
                   <p className="stat-number text-primary">{watch.specs.powerReserve}</p>
                   <p className="stat-label">Power Reserve</p>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </section>
 
       {/* Price & CTA */}
       <section className="section-luxury bg-card border-t border-border">
         <div className="container-luxury text-center">
           <p className="subheading-elegant mb-4">Investment</p>
           <p className="font-display text-5xl md:text-6xl text-foreground mb-8">
             {watch.price}
           </p>
           <Link to="/contact" className="btn-gold inline-block">
             Request Information
           </Link>
         </div>
       </section>
     </>
   );
 };
 
 export default WatchDetail;