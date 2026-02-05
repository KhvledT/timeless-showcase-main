 import { useEffect, useRef } from 'react';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 
 gsap.registerPlugin(ScrollTrigger);
 
 export const PhilosophySection = () => {
   const sectionRef = useRef<HTMLElement>(null);
   const textRef = useRef<HTMLDivElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     const section = sectionRef.current;
     const text = textRef.current;
 
     if (!section || !text) return;
 
     const words = text.querySelectorAll('.word');
 
     gsap.fromTo(
       words,
       { opacity: 0.1 },
       {
         opacity: 1,
         stagger: 0.1,
         ease: 'none',
         scrollTrigger: {
           trigger: section,
           start: 'top 60%',
           end: 'bottom 40%',
           scrub: true,
         },
       }
     );
 
     return () => {
       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
     };
   }, []);
 
   const philosophyText = "In the pursuit of perfection, we dedicate ourselves to the art of timekeeping. Each timepiece is a symphony of precision, craftsmanship, and timeless design.";
 
   return (
     <section
       ref={sectionRef}
       className="section-luxury bg-background"
     >
       <div className="container-luxury">
         <div className="max-w-4xl mx-auto text-center">
           <p className="subheading-elegant mb-8">Our Philosophy</p>
           
           <div
             ref={textRef}
             className="font-display text-3xl md:text-4xl lg:text-5xl leading-relaxed text-foreground"
           >
             {philosophyText.split(' ').map((word, index) => (
               <span key={index} className="word inline-block mr-[0.3em]">
                 {word}
               </span>
             ))}
           </div>
         </div>
       </div>
     </section>
   );
 };