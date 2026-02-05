import { motion, useScroll, useTransform } from 'framer-motion';
import heroWatch from '@/assets/hero-watch.jpg';

export const Hero = () => {
  const { scrollYProgress } = useScroll();

  // يتحكم في الظهور والاختفاء مع السكول
  const contentOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.3], [0, -60]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={heroWatch}
          alt="Luxury timepiece"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-background/30" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="subheading-elegant mb-6"
        >
          Since 1892
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="hero-display text-foreground mb-8"
        >
          <span className="block">Masters of</span>
          <span className="block text-primary italic">Time</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="body-elegant max-w-xl"
        >
          Crafting exceptional timepieces that transcend generations
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="absolute bottom-12 scroll-indicator"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};
