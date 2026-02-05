 import { useEffect, useRef } from 'react';
 import { Link } from 'react-router-dom';
 import { motion } from 'framer-motion';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 import { heritageTimeline } from '@/data/watches';
 import { ArrowRight } from 'lucide-react';
 
 gsap.registerPlugin(ScrollTrigger);
 
 export const HeritagePreview = () => {
   const sectionRef = useRef<HTMLElement>(null);
   const timelineRef = useRef<HTMLDivElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     const items = timelineRef.current?.querySelectorAll('.timeline-item');
     if (!items) return;
 
     gsap.fromTo(
       items,
       { opacity: 0, x: -50 },
       {
         opacity: 1,
         x: 0,
         stagger: 0.15,
         duration: 0.8,
         ease: 'power3.out',
         scrollTrigger: {
           trigger: sectionRef.current,
           start: 'top 60%',
           toggleActions: 'play none none reverse',
         },
       }
     );
 
     return () => {
       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
     };
   }, []);
 
   const previewItems = heritageTimeline.slice(0, 3);
 
   return (
     <section ref={sectionRef} className="section-luxury bg-background">
       <div className="container-luxury">
         <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
           {/* Content */}
           <div>
             <p className="subheading-elegant mb-6">Heritage</p>
             
             <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
               A Legacy of<br />
               <span className="text-primary italic">Excellence</span>
             </h2>
             
             <p className="body-elegant mb-8">
               For over a century, Eternité has stood as a beacon of horological 
               excellence. Our journey began in 1892 with a vision to create 
               timepieces that would transcend generations.
             </p>
 
             <motion.div
               whileHover={{ x: 10 }}
               transition={{ duration: 0.3 }}
             >
               <Link
                 to="/heritage"
                 className="inline-flex items-center gap-3 group"
               >
                 <span className="btn-luxury">
                   <span>Explore Our History</span>
                 </span>
                 <ArrowRight className="w-5 h-5 text-primary" />
               </Link>
             </motion.div>
           </div>
 
           {/* Timeline Preview */}
           <div ref={timelineRef} className="relative">
             <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary to-primary/50" />
             
             <div className="space-y-12">
               {previewItems.map((item, index) => (
                 <div
                   key={item.year}
                   className="timeline-item relative pl-12"
                 >
                   {/* Dot */}
                   <div className="absolute left-0 w-8 h-8 rounded-full border border-primary bg-background flex items-center justify-center">
                     <div className="w-2 h-2 rounded-full bg-primary" />
                   </div>
                   
                   {/* Content */}
                   <div>
                     <p className="text-primary font-display text-2xl mb-2">
                       {item.year}
                     </p>
                     <h3 className="font-display text-xl text-foreground mb-2">
                       {item.title}
                     </h3>
                     <p className="text-muted-foreground text-sm">
                       {item.description}
                     </p>
                   </div>
                 </div>
               ))}
             </div>
           </div>
         </div>
       </div>
     </section>
   );
 };