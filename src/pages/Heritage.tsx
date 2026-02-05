 import { useEffect, useRef } from 'react';
 import { motion } from 'framer-motion';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 import { heritageTimeline } from '@/data/watches';
 
 gsap.registerPlugin(ScrollTrigger);
 
 const Heritage = () => {
   const heroRef = useRef<HTMLElement>(null);
   const timelineRef = useRef<HTMLElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     // Timeline items animation
     const items = timelineRef.current?.querySelectorAll('.timeline-item');
     if (items) {
       items.forEach((item, index) => {
         gsap.fromTo(
           item,
           { opacity: 0, y: 50 },
           {
             opacity: 1,
             y: 0,
             duration: 1,
             ease: 'power3.out',
             scrollTrigger: {
               trigger: item,
               start: 'top 80%',
               toggleActions: 'play none none reverse',
             },
           }
         );
       });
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
         className="relative min-h-[70vh] flex items-center justify-center pt-24 bg-background"
       >
         <div className="container-luxury text-center">
           <motion.p
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="subheading-elegant mb-6"
           >
             Since 1892
           </motion.p>
 
           <motion.h1
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="hero-display text-foreground mb-8"
           >
             Our<br />
             <span className="text-primary italic">Heritage</span>
           </motion.h1>
 
           <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.6 }}
             className="body-elegant mx-auto"
           >
             A journey through time, marked by innovation, dedication, and an 
             unwavering commitment to excellence
           </motion.p>
         </div>
       </section>
 
       {/* Timeline Section */}
       <section ref={timelineRef} className="section-luxury bg-secondary">
         <div className="container-luxury">
           <div className="relative max-w-4xl mx-auto">
             {/* Center line */}
             <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent -translate-x-1/2 hidden md:block" />
 
             <div className="space-y-24">
               {heritageTimeline.map((item, index) => (
                 <div
                   key={item.year}
                   className={`timeline-item relative grid md:grid-cols-2 gap-8 md:gap-16 ${
                     index % 2 === 1 ? 'md:text-right' : ''
                   }`}
                 >
                   {/* Year dot - center on desktop */}
                   <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2">
                     <div className="w-4 h-4 rounded-full border-2 border-primary bg-background" />
                   </div>
 
                   {/* Content */}
                   <div
                     className={`${
                       index % 2 === 0 ? 'md:pr-16' : 'md:order-2 md:pl-16 md:text-left'
                     }`}
                   >
                     <p className="font-display text-5xl text-primary mb-4">
                       {item.year}
                     </p>
                     <h3 className="font-display text-2xl text-foreground mb-4">
                       {item.title}
                     </h3>
                     <p className="text-muted-foreground">
                       {item.description}
                     </p>
                   </div>
 
                   {/* Spacer for alternating layout */}
                   <div className={index % 2 === 1 ? 'md:order-1' : ''} />
                 </div>
               ))}
             </div>
           </div>
         </div>
       </section>
 
       {/* Legacy Statement */}
       <section className="section-luxury bg-card border-t border-border">
         <div className="container-luxury">
           <div className="max-w-4xl mx-auto text-center">
             <p className="subheading-elegant mb-6">The Future</p>
             <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-relaxed">
               As we look to the future, we remain guided by the principles that 
               have defined us for over a century: precision, artistry, and an 
               uncompromising dedication to excellence.
             </h2>
           </div>
         </div>
       </section>
     </>
   );
 };
 
 export default Heritage;