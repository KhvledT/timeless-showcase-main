 import { Link } from 'react-router-dom';
 import { motion } from 'framer-motion';
 
 const footerLinks = {
   discover: [
     { href: '/collection', label: 'Collection' },
     { href: '/craftsmanship', label: 'Craftsmanship' },
     { href: '/heritage', label: 'Heritage' },
   ],
   experience: [
     { href: '/contact', label: 'Contact' },
     { href: '/contact', label: 'Find a Boutique' },
     { href: '/contact', label: 'Book an Appointment' },
   ],
   legal: [
     { href: '#', label: 'Privacy Policy' },
     { href: '#', label: 'Terms of Service' },
     { href: '#', label: 'Cookie Settings' },
   ],
 };
 
 export const Footer = () => {
   return (
     <footer className="bg-secondary border-t border-border">
       <div className="container-luxury section-luxury">
         {/* Main Footer Content */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
           {/* Brand Column */}
           <div className="lg:col-span-1">
             <Link to="/" className="inline-block mb-6">
               <span className="font-display text-2xl tracking-[0.1em] text-foreground">
                 ETERNITÉ
               </span>
             </Link>
             <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
               Crafting exceptional timepieces since 1892. Each watch is a testament to our unwavering commitment to precision and artistry.
             </p>
           </div>
 
           {/* Discover */}
           <div>
             <h4 className="subheading-elegant mb-6">Discover</h4>
             <ul className="space-y-4">
               {footerLinks.discover.map((link) => (
                 <li key={link.label}>
                   <Link
                     to={link.href}
                     className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                   >
                     {link.label}
                   </Link>
                 </li>
               ))}
             </ul>
           </div>
 
           {/* Experience */}
           <div>
             <h4 className="subheading-elegant mb-6">Experience</h4>
             <ul className="space-y-4">
               {footerLinks.experience.map((link) => (
                 <li key={link.label}>
                   <Link
                     to={link.href}
                     className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                   >
                     {link.label}
                   </Link>
                 </li>
               ))}
             </ul>
           </div>
 
           {/* Newsletter */}
           <div>
             <h4 className="subheading-elegant mb-6">Stay Informed</h4>
             <p className="text-muted-foreground text-sm mb-4">
               Receive exclusive updates on new collections and events.
             </p>
             <motion.form
               className="flex flex-col gap-3"
               onSubmit={(e) => e.preventDefault()}
             >
               <input
                 type="email"
                 placeholder="Your email"
                 className="bg-input border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
               />
               <motion.button
                 whileHover={{ scale: 1.02 }}
                 whileTap={{ scale: 0.98 }}
                 type="submit"
                 className="btn-gold text-xs"
               >
                 Subscribe
               </motion.button>
             </motion.form>
           </div>
         </div>
 
         {/* Divider */}
         <div className="divider-luxury mb-8" />
 
         {/* Bottom Footer */}
         <div className="flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-muted-foreground text-xs">
             © {new Date().getFullYear()} Eternité. All rights reserved.
           </p>
           <div className="flex gap-6">
             {footerLinks.legal.map((link) => (
               <Link
                 key={link.label}
                 to={link.href}
                 className="text-muted-foreground hover:text-foreground transition-colors text-xs"
               >
                 {link.label}
               </Link>
             ))}
           </div>
         </div>
       </div>
     </footer>
   );
 };