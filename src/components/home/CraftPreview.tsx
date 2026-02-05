 import { useEffect, useRef } from 'react';
 import { Link } from 'react-router-dom';
 import { motion } from 'framer-motion';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 import craftsmanshipHero from '@/assets/craftsmanship-hero.jpg';
 import { ArrowRight } from 'lucide-react';
 
 gsap.registerPlugin(ScrollTrigger);
 
 export const CraftPreview = () => {
   const sectionRef = useRef<HTMLElement>(null);
   const imageRef = useRef<HTMLDivElement>(null);
   const contentRef = useRef<HTMLDivElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     const section = sectionRef.current;
     const image = imageRef.current;
     const content = contentRef.current;
 
     if (!section || !image || !content) return;
 
     // Parallax on image
     gsap.to(image, {
       yPercent: -20,
       ease: 'none',
       scrollTrigger: {
         trigger: section,
         start: 'top bottom',
         end: 'bottom top',
         scrub: true,
       },
     });
 
     // Reveal content
     gsap.fromTo(
       content.children,
       { opacity: 0, y: 50 },
       {
         opacity: 1,
         y: 0,
         stagger: 0.15,
         duration: 1,
         ease: 'power3.out',
         scrollTrigger: {
           trigger: section,
           start: 'top 60%',
           toggleActions: 'play none none reverse',
         },
       }
     );
 
     return () => {
       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
     };
   }, []);
 
   return (
     <section
       ref={sectionRef}
       className="relative min-h-screen overflow-hidden bg-background"
     >
       <div className="grid lg:grid-cols-2 min-h-screen">
         {/* Image Side */}
         <div className="relative h-[60vh] lg:h-auto overflow-hidden">
           <div
             ref={imageRef}
             className="absolute inset-0 w-full h-[120%] -top-[10%]"
           >
             <img
               src={craftsmanshipHero}
               alt="Master watchmaker at work"
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent lg:bg-none" />
           </div>
         </div>
 
         {/* Content Side */}
         <div className="relative flex items-center lg:pl-12 xl:pl-24">
           <div
             ref={contentRef}
             className="container-luxury lg:px-0 py-16 lg:py-24"
           >
             <p className="subheading-elegant mb-6">Craftsmanship</p>
             
             <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
               The Art of<br />
               <span className="text-primary italic">Precision</span>
             </h2>
             
             <p className="body-elegant mb-8">
               Each Eternité timepiece requires over 18 months of dedicated craftsmanship. 
               Our master watchmakers, trained in techniques passed down through generations, 
               assemble over 300 individual components with unwavering precision.
             </p>
 
             <div className="grid grid-cols-3 gap-6 mb-12">
               <div>
                 <p className="stat-number text-primary">312</p>
                 <p className="stat-label">Components</p>
               </div>
               <div>
                 <p className="stat-number text-primary">18</p>
                 <p className="stat-label">Months</p>
               </div>
               <div>
                 <p className="stat-number text-primary">130</p>
                 <p className="stat-label">Years Legacy</p>
               </div>
             </div>
 
             <motion.div
               whileHover={{ x: 10 }}
               transition={{ duration: 0.3 }}
             >
               <Link
                 to="/craftsmanship"
                 className="inline-flex items-center gap-3 group"
               >
                 <span className="btn-luxury">
                   <span>Discover Our Craft</span>
                 </span>
                 <ArrowRight className="w-5 h-5 text-primary" />
               </Link>
             </motion.div>
           </div>
         </div>
       </div>
     </section>
   );
 };