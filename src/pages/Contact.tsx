 import { useState } from 'react';
 import { motion } from 'framer-motion';
 import { MapPin, Phone, Mail, Clock } from 'lucide-react';
 
 const Contact = () => {
   const [formData, setFormData] = useState({
     name: '',
     email: '',
     phone: '',
     interest: '',
     message: '',
   });
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     // Handle form submission
     console.log('Form submitted:', formData);
   };
 
   const handleChange = (
     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
   ) => {
     setFormData({
       ...formData,
       [e.target.name]: e.target.value,
     });
   };
 
   return (
     <>
       {/* Hero Section */}
       <section className="relative min-h-[50vh] flex items-center justify-center pt-24 bg-background">
         <div className="container-luxury text-center">
           <motion.p
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="subheading-elegant mb-6"
           >
             Get in Touch
           </motion.p>
 
           <motion.h1
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="hero-display text-foreground mb-8"
           >
             Contact<br />
             <span className="text-primary italic">Us</span>
           </motion.h1>
 
           <motion.p
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.6 }}
             className="body-elegant mx-auto"
           >
             We welcome your inquiries and look forward to assisting you
           </motion.p>
         </div>
       </section>
 
       {/* Contact Content */}
       <section className="section-luxury bg-secondary">
         <div className="container-luxury">
           <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
             {/* Contact Form */}
             <motion.div
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.3 }}
             >
               <h2 className="font-display text-3xl text-foreground mb-8">
                 Send Us a Message
               </h2>
 
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                       Name
                     </label>
                     <input
                       type="text"
                       name="name"
                       value={formData.name}
                       onChange={handleChange}
                       required
                       className="w-full bg-input border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                     />
                   </div>
                   <div>
                     <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                       Email
                     </label>
                     <input
                       type="email"
                       name="email"
                       value={formData.email}
                       onChange={handleChange}
                       required
                       className="w-full bg-input border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                     />
                   </div>
                 </div>
 
                 <div className="grid md:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                       Phone
                     </label>
                     <input
                       type="tel"
                       name="phone"
                       value={formData.phone}
                       onChange={handleChange}
                       className="w-full bg-input border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                     />
                   </div>
                   <div>
                     <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                       Interest
                     </label>
                     <select
                       name="interest"
                       value={formData.interest}
                       onChange={handleChange}
                       className="w-full bg-input border border-border px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                     >
                       <option value="">Select an option</option>
                       <option value="purchase">Purchase Inquiry</option>
                       <option value="service">Service Request</option>
                       <option value="boutique">Boutique Visit</option>
                       <option value="other">Other</option>
                     </select>
                   </div>
                 </div>
 
                 <div>
                   <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                     Message
                   </label>
                   <textarea
                     name="message"
                     value={formData.message}
                     onChange={handleChange}
                     rows={5}
                     required
                     className="w-full bg-input border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                   />
                 </div>
 
                 <motion.button
                   whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.98 }}
                   type="submit"
                   className="btn-gold w-full"
                 >
                   Send Message
                 </motion.button>
               </form>
             </motion.div>
 
             {/* Contact Info */}
             <motion.div
               initial={{ opacity: 0, x: 30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.5 }}
             >
               <h2 className="font-display text-3xl text-foreground mb-8">
                 Visit Our Boutique
               </h2>
 
               <div className="space-y-8">
                 <div className="flex gap-4">
                   <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                   <div>
                     <p className="text-foreground font-medium mb-1">Address</p>
                     <p className="text-muted-foreground">
                       42 Rue du Rhône<br />
                       1204 Geneva, Switzerland
                     </p>
                   </div>
                 </div>
 
                 <div className="flex gap-4">
                   <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                   <div>
                     <p className="text-foreground font-medium mb-1">Phone</p>
                     <p className="text-muted-foreground">
                       +41 22 123 4567
                     </p>
                   </div>
                 </div>
 
                 <div className="flex gap-4">
                   <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                   <div>
                     <p className="text-foreground font-medium mb-1">Email</p>
                     <p className="text-muted-foreground">
                       contact@eternite.com
                     </p>
                   </div>
                 </div>
 
                 <div className="flex gap-4">
                   <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                   <div>
                     <p className="text-foreground font-medium mb-1">Hours</p>
                     <p className="text-muted-foreground">
                       Monday – Saturday: 10:00 – 19:00<br />
                       Sunday: By appointment only
                     </p>
                   </div>
                 </div>
               </div>
 
               {/* Map placeholder */}
               <div className="mt-12 aspect-video bg-card border border-border flex items-center justify-center">
                 <p className="text-muted-foreground text-sm">Map Location</p>
               </div>
             </motion.div>
           </div>
         </div>
       </section>
     </>
   );
 };
 
 export default Contact;