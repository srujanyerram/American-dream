import React from 'react';
import { motion } from 'motion/react';

interface ImmersiveSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function ImmersiveSection({ id, children, className }: ImmersiveSectionProps) {
  return (
    <section 
      id={id}
      className={`min-h-screen relative flex items-center justify-center overflow-hidden py-24 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-100px", once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="container mx-auto px-12 md:px-24 z-10"
      >
        {children}
      </motion.div>
    </section>
  );
}
