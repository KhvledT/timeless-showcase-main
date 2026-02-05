 import { useEffect, useRef, useState } from 'react';
 import { gsap } from 'gsap';
 import { ScrollTrigger } from 'gsap/ScrollTrigger';
 
 gsap.registerPlugin(ScrollTrigger);
 
 interface StatProps {
   value: number;
   suffix?: string;
   label: string;
 }
 
 const AnimatedStat = ({ value, suffix = '', label }: StatProps) => {
   const [displayValue, setDisplayValue] = useState(0);
   const ref = useRef<HTMLDivElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     
     if (prefersReducedMotion) {
       setDisplayValue(value);
       return;
     }
 
     const element = ref.current;
     if (!element) return;
 
     const obj = { val: 0 };
 
     ScrollTrigger.create({
       trigger: element,
       start: 'top 80%',
       onEnter: () => {
         gsap.to(obj, {
           val: value,
           duration: 2,
           ease: 'power2.out',
           onUpdate: () => setDisplayValue(Math.round(obj.val)),
         });
       },
       once: true,
     });
 
     return () => {
       ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
     };
   }, [value]);
 
   return (
     <div ref={ref} className="text-center">
       <p className="stat-number text-foreground">
         {displayValue.toLocaleString()}{suffix}
       </p>
       <p className="stat-label">{label}</p>
     </div>
   );
 };
 
 export const PrecisionStats = () => {
   const sectionRef = useRef<HTMLElement>(null);
 
   useEffect(() => {
     const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (prefersReducedMotion) return;
 
     const section = sectionRef.current;
     if (!section) return;
 
     gsap.fromTo(
       section,
       { opacity: 0 },
       {
         opacity: 1,
         duration: 1,
         scrollTrigger: {
           trigger: section,
           start: 'top 80%',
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
       className="section-luxury bg-card border-y border-border"
     >
       <div className="container-luxury">
         <div className="text-center mb-16">
           <p className="subheading-elegant mb-4">Precision by Numbers</p>
           <h2 className="font-display text-3xl md:text-4xl text-foreground">
             Uncompromising Excellence
           </h2>
         </div>
 
         <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-16">
           <AnimatedStat value={1892} label="Year Founded" />
           <AnimatedStat value={312} label="Components per Watch" />
           <AnimatedStat value={28800} label="Vibrations per Hour" />
           <AnimatedStat value={72} suffix="h" label="Power Reserve" />
         </div>
       </div>
     </section>
   );
 };