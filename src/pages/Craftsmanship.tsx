 import { useEffect, useRef } from 'react';
 import { motion } from 'framer-motion';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 import { craftSteps } from '@/data/watches';
 import craftsmanshipHero from '@/assets/craftsmanship-hero.jpg';
 import movementDetail from '@/assets/movement-detail.jpg';
 
 gsap.registerPlugin(ScrollTrigger);
 
 const Craftsmanship = () => {
   const heroRef = useRef<HTMLElement>(null);
   const stepsRef = useRef<HTMLElement>(null);
 
   useEffect(() => {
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
 
     // Steps pinned scroll
     const steps = stepsRef.current?.querySelectorAll('.craft-step');
     if (steps) {
       steps.forEach((step, index) => {
         gsap.fromTo(
           step,
           { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
           {
             opacity: 1,
             x: 0,
             duration: 1,
             ease: 'power3.out',
             scrollTrigger: {
               trigger: step,
               start: 'top 70%',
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
       <section ref={heroRef} className="relative min-h-screen overflow-hidden">
         <div className="hero-image absolute inset-0 w-full h-[120%] -top-[10%]">
           <img
             src={craftsmanshipHero}
             alt="Master watchmaker"
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
         </div>
 
         <div className="relative h-screen flex flex-col justify-end pb-24">
           <div className="container-luxury">
             <motion.p
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="subheading-elegant mb-6"
             >
               The Art
             </motion.p>
 
             <motion.h1
               initial={{ opacity: 0, y: 40 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               className="hero-display text-foreground mb-8"
             >
               Craftsmanship
             </motion.h1>
 
             <motion.p
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.7 }}
               className="body-elegant max-w-2xl"
             >
               Every Eternité timepiece is the result of countless hours of dedication, 
               passed down through generations of master watchmakers. This is the art 
               of true precision.
             </motion.p>
           </div>
         </div>
       </section>
 
       {/* Philosophy Section */}
       <section className="section-luxury bg-secondary">
         <div className="container-luxury">
           <div className="max-w-4xl mx-auto text-center">
             <p className="subheading-elegant mb-6">Our Philosophy</p>
             <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground leading-relaxed">
               "Perfection is not a destination, but a continuous journey. 
               Each watch we create is a commitment to excellence that knows no compromise."
             </h2>
             <p className="mt-8 text-muted-foreground italic">
               — Antoine Eternité III, Master Watchmaker
             </p>
           </div>
         </div>
       </section>
 
       {/* Process Steps */}
       <section ref={stepsRef} className="section-luxury bg-background">
         <div className="container-luxury">
           <div className="text-center mb-20">
             <p className="subheading-elegant mb-4">The Process</p>
             <h2 className="font-display text-4xl md:text-5xl text-foreground">
               18 Months of Dedication
             </h2>
           </div>
 
           <div className="space-y-32">
             {craftSteps.map((step, index) => (
               <div
                 key={step.step}
                 className={`craft-step grid lg:grid-cols-2 gap-12 lg:gap-24 items-center ${
                   index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                 }`}
               >
                 <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                   <div className="flex items-center gap-6 mb-6">
                     <span className="font-display text-6xl text-primary/30">
                       {String(step.step).padStart(2, '0')}
                     </span>
                     <div>
                       <h3 className="font-display text-3xl text-foreground">
                         {step.title}
                       </h3>
                       <p className="text-primary text-sm tracking-widest">
                         {step.duration}
                       </p>
                     </div>
                   </div>
                   <p className="body-elegant">
                     {step.description}
                   </p>
                 </div>
 
                 <div className={`aspect-square bg-card border border-border ${
                   index % 2 === 1 ? 'lg:order-1' : ''
                 }`}>
                   <div className="w-full h-full flex items-center justify-center">
                     <span className="font-display text-8xl text-primary/10">
                       {String(step.step).padStart(2, '0')}
                     </span>
                   </div>
                 </div>
               </div>
             ))}
           </div>
         </div>
       </section>
 
       {/* Movement Detail */}
       <section className="relative min-h-screen">
         <div className="absolute inset-0">
           <img
             src={movementDetail}
             alt="Watch movement detail"
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-background/80" />
         </div>
 
         <div className="relative h-screen flex items-center">
           <div className="container-luxury">
             <div className="max-w-2xl mx-auto text-center">
               <p className="subheading-elegant mb-6">The Result</p>
               <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-8">
                 312 Components.<br />
                 <span className="text-primary italic">One Masterpiece.</span>
               </h2>
               <p className="body-elegant">
                 Each component is individually crafted, decorated, and assembled 
                 by hand. The result is a timepiece that will be treasured for generations.
               </p>
             </div>
           </div>
         </div>
       </section>
     </>
   );
 };
 
 export default Craftsmanship;