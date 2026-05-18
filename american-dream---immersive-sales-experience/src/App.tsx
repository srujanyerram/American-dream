/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { ImmersiveSection } from './components/ImmersiveSection';
import { OpportunityAssistant } from './components/OpportunityAssistant';
import { cn } from './lib/utils';
import { 
  ArrowRight, 
  ExternalLink, 
  ShoppingBag, 
  Ticket, 
  Coffee,
  Globe,
  Users,
  Zap
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('section').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative bg-brand-bg select-none">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-white/20 z-[60] origin-left"
        style={{ scaleX }}
      />

      <Sidebar activeSection={activeSection} onNavigate={scrollTo} />

      {/* Background Cinematic Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-bg/40 to-brand-bg z-10" />
        <div className="absolute inset-0 bg-black/30 z-10" />
      </div>

      <main className="relative z-20">
        
        {/* HERO SECTION */}
        <ImmersiveSection id="hero" className="flex-col">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover scale-105 opacity-60"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-shopping-center-with-high-roof-and-glass-windows-40348-large.mp4" type="video/mp4" />
            </video>
          </div>
          
          <div className="relative z-10 text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="inline-block px-4 py-1 glass rounded-full mb-4"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-white/60">
                The New Era of Destination
              </span>
            </motion.div>
            
            <h1 className="font-display font-medium text-7xl md:text-9xl tracking-tight leading-[0.8] text-glow">
              AMERICAN<br />DREAM
            </h1>
            
            <p className="max-w-2xl mx-auto text-brand-secondary text-lg md:text-xl font-light tracking-wide leading-relaxed">
              Not a mall. Not a theme park. A 3-million-square-foot ecosystem of the world's most sought-after experiences.
            </p>

            <div className="flex justify-center gap-6 pt-12">
              <button 
                onClick={() => scrollTo('ai')}
                className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-display font-bold text-sm tracking-widest uppercase transition-all hover:bg-white/90 active:scale-95"
              >
                Inquire Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </ImmersiveSection>

        {/* SCALE SECTION */}
        <ImmersiveSection id="scale">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="space-y-4">
                <h2 className="font-display text-4xl md:text-6xl font-medium leading-none">
                  UNPARALLELED<br />SCALE.
                </h2>
                <div className="w-20 h-1 bg-white/20" />
              </div>
              
              <p className="text-brand-secondary text-lg font-light leading-relaxed">
                Located just 5 miles from Manhattan, American Dream is the premier platform for brands seeking global visibility and deep engagement.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-8">
                {[
                  { label: 'Annual Visitors', value: '40M+', icon: Users },
                  { label: 'Trade Area Population', value: '20M', icon: Globe },
                  { label: 'SQ FT Experience', value: '3M', icon: Zap },
                  { label: 'Major Attractions', value: '15+', icon: Ticket }
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <stat.icon className="text-white/40 mb-2" size={24} />
                    <div className="text-3xl font-display font-bold">{stat.value}</div>
                    <div className="text-[10px] uppercase tracking-widest text-brand-secondary">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden glass relative group">
                  <img src="https://images.unsplash.com/photo-1519420573924-65fcd45245f8?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" alt="Experience" />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent">
                    <span className="text-[10px] uppercase tracking-widest">Entertainment</span>
                  </div>
                </div>
                <div className="aspect-[1/1] rounded-2xl overflow-hidden glass relative group">
                  <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" alt="Retail" />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent">
                    <span className="text-[10px] uppercase tracking-widest">Retail</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-[1/1] rounded-2xl overflow-hidden glass relative group">
                  <img src="https://images.unsplash.com/photo-1550966841-3ee3ad359051?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" alt="Dining" />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent">
                    <span className="text-[10px] uppercase tracking-widest">Dining</span>
                  </div>
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden glass relative group">
                  <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" alt="Attractions" />
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent">
                   <span className="text-[10px] uppercase tracking-widest">Atmosphere</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ImmersiveSection>

        {/* RETAIL SECTION */}
        <ImmersiveSection id="retail" className="py-40 relative">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover opacity-30 grayscale saturate-0"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-women-walking-in-a-luxury-clothing-store-40344-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-brand-bg/60 to-brand-bg" />
          </div>

           <div className="relative z-10 max-w-5xl mx-auto text-center space-y-16">
              <div className="space-y-6">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  className="w-16 h-16 rounded-full glass mx-auto flex items-center justify-center"
                >
                  <ShoppingBag className="text-white" size={32} />
                </motion.div>
                <h2 className="font-display text-5xl md:text-8xl font-bold tracking-tighter text-glow">
                  THE CANVAS FOR<br />GLOBAL ICONS.
                </h2>
                <p className="text-brand-secondary text-xl font-light leading-relaxed max-w-2xl mx-auto">
                  American Dream isn't just space; it's a statement. Join the most successful retail ecosystem in the world.
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-6 md:gap-12 pt-8">
                {['ZARA', 'H&M', 'APPLE', 'UNIQLO', 'PRIMARK', 'NIKE', 'TIFFANY', 'HERMES', 'SAKS'].map((brand, i) => (
                  <motion.div
                    key={brand}
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ 
                      scale: 1.1, 
                      backgroundColor: "rgba(255,255,255,0.1)",
                      boxShadow: "0 0 30px rgba(255,255,255,0.1)"
                    }}
                    className="px-8 py-4 glass rounded-xl cursor-default transition-all duration-300"
                  >
                    <span className="font-display font-black text-xl md:text-3xl tracking-tighter text-white/60 hover:text-white transition-colors">
                      {brand}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="pt-12"
              >
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-brand-secondary">
                  <div className="w-12 h-px bg-white/20" />
                   Over 450+ Retail Partners
                  <div className="w-12 h-px bg-white/20" />
                </div>
              </motion.div>
           </div>
        </ImmersiveSection>

        {/* LUXURY SECTION */}
        <ImmersiveSection id="luxury">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div className="order-2 lg:order-1 relative h-[600px] w-full rounded-3xl overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1548033511-42fa7b6382ce?auto=format&fit=crop&q=80&w=1200" 
                 className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                 alt="The Avenue"
               />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-1000" />
             </div>
             
             <div className="order-1 lg:order-2 space-y-10">
               <div className="space-y-4">
                 <span className="text-[10px] uppercase tracking-[0.5em] text-brand-secondary font-medium">Elevated Retail</span>
                 <h2 className="font-serif italic text-6xl md:text-8xl leading-tight">The Avenue.</h2>
               </div>
               
               <p className="text-brand-secondary text-lg font-light leading-relaxed">
                 A curated sanctuary of sophistication. The Avenue represents the absolute pinnacle of luxury retail, featuring soaring glass architecture and the world's most prestigious fashion houses.
               </p>

               <div className="space-y-6">
                 {[
                   'Private VIP Shopping Lounges',
                   'Curated Luxury Concierge Service',
                   'World-class Art Installations',
                   'Five-star Culinary Integrations'
                 ].map(feature => (
                   <div key={feature} className="flex items-center gap-4 group">
                     <div className="w-2 h-2 rounded-full bg-white group-hover:shadow-[0_0_10px_white] transition-all" />
                     <span className="text-sm font-display uppercase tracking-widest text-brand-secondary group-hover:text-white transition-colors">{feature}</span>
                   </div>
                 ))}
               </div>
             </div>
           </div>
        </ImmersiveSection>

        {/* ENTERTAINMENT */}
        <ImmersiveSection id="entertainment">
          <div className="space-y-20">
            <div className="text-center space-y-6">
               <h2 className="font-display text-6xl md:text-8xl font-medium tracking-tighter">BEYOND IMAGINATION.</h2>
               <p className="text-brand-secondary max-w-2xl mx-auto text-lg font-light">
                 We've combined global wonder with local energy. Attractions that break world records, every day.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'DreamWorks Water Park', desc: 'The largest indoor water park in North America.', img: 'https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?auto=format&fit=crop&q=80&w=800' },
                { title: 'Nickelodeon Universe', desc: 'The largest indoor theme park in the Western Hemisphere.', img: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800' },
                { title: 'Big SNOW American Dream', desc: 'North America’s first and only year-round indoor ski resort.', img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&q=80&w=800' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="group relative h-[500px] rounded-3xl overflow-hidden glass p-8 flex flex-col justify-end"
                >
                  <img src={item.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt={item.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                  
                  <div className="relative z-20 space-y-2">
                    <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                    <p className="text-sm text-brand-secondary leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </ImmersiveSection>

        {/* LIFESTYLE & DINING */}
        <ImmersiveSection id="lifestyle">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div className="space-y-12">
               <div className="space-y-4">
                 <Coffee className="text-white/20" size={48} />
                 <h2 className="font-display text-5xl md:text-7xl font-medium tracking-tight">CULINARY<br />MODERNITY.</h2>
               </div>
               
               <p className="text-brand-secondary text-lg font-light leading-relaxed">
                 Dining is the heartbeat of American Dream. From the curated Global Food Hall to Michelin-caliber dining at The Avenue, we treat food as a lifestyle draw, not an afterthought.
               </p>

               <div className="flex gap-4">
                 <div className="flex -space-x-4">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-bg relative overflow-hidden bg-white/10">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                      </div>
                    ))}
                 </div>
                 <div className="flex flex-col justify-center">
                   <span className="text-xs font-bold font-display">120+ DINING CURATIONS</span>
                   <span className="text-[10px] text-brand-secondary tracking-widest">FROM 14 NATIONS</span>
                 </div>
               </div>
             </div>

             <div className="grid grid-cols-2 gap-4 h-[600px]">
               <div className="h-full rounded-2xl overflow-hidden glass">
                 <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale brightness-50" alt="Dining" />
               </div>
               <div className="grid grid-rows-2 gap-4 h-full">
                 <div className="rounded-2xl overflow-hidden glass">
                   <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Food" />
                 </div>
                 <div className="rounded-2xl overflow-hidden glass">
                   <video 
                     autoPlay 
                     muted 
                     loop 
                     playsInline
                     className="w-full h-full object-cover opacity-60"
                   >
                     <source src="https://assets.mixkit.co/videos/preview/mixkit-pouring-red-wine-into-a-glass-in-slow-motion-4256-large.mp4" type="video/mp4" />
                   </video>
                 </div>
               </div>
             </div>
           </div>
        </ImmersiveSection>

        {/* VENUES & EVENTS */}
        <ImmersiveSection id="venues" className="bg-black/60">
           <div className="space-y-20">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
               <h2 className="font-display text-5xl md:text-8xl font-bold tracking-tighter leading-none">
                 GLOBAL<br />PLATFORM.
               </h2>
               <p className="text-brand-secondary text-lg font-light lg:pb-4 max-w-md">
                 We don't just host events; we create culture. Our massive venues are designed for concerts, product launches, and world-class conventions.
               </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                 { title: 'The Stage', cap: '3,000 Cap', feature: 'Live Nation Partnered Venue' },
                 { title: 'Grand Court', cap: 'Multi-Level', feature: 'Brand Activation Epicenter' },
                 { title: 'DreamWorks Arena', cap: 'Immersive', feature: 'Global Live Broadcast Ready' }
               ].map((venue, i) => (
                 <div key={i} className="group p-8 rounded-3xl border border-white/5 hover:border-white/20 bg-white/5 transition-all">
                    <div className="text-[10px] uppercase tracking-widest text-brand-accent mb-2 font-bold">{venue.cap}</div>
                    <h3 className="font-display text-3xl font-medium mb-4 group-hover:translate-x-2 transition-transform">{venue.title}</h3>
                    <p className="text-brand-secondary text-sm mb-6">{venue.feature}</p>
                    <div className="w-full aspect-video rounded-xl bg-white/5 overflow-hidden">
                       <img src={`https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800&sig=${i}`} className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity duration-700" alt="Venue" />
                    </div>
                 </div>
               ))}
             </div>
           </div>
        </ImmersiveSection>

        {/* AI PITCH SECTION */}
        <ImmersiveSection id="ai" className="bg-white/5 backdrop-blur-3xl">
           <div className="text-center space-y-16">
              <div className="space-y-6">
                <h2 className="font-display text-5xl md:text-8xl font-medium tracking-tight">YOUR STORY<br />STARTS HERE.</h2>
                <p className="text-brand-secondary max-w-xl mx-auto font-light text-lg">
                  Every partnership at American Dream is bespoke. Use our Strategic Analyst to visualize your brand's impact.
                </p>
              </div>

              <OpportunityAssistant />

              <div className="pt-12 text-[10px] uppercase tracking-[0.5em] text-brand-secondary">
                Powered by Gemini Intelligence • Strategic Commercial Division
              </div>
           </div>
        </ImmersiveSection>

        {/* FOOTER ACTION */}
        <footer className="py-24 bg-white text-black">
          <div className="container mx-auto px-12 md:px-24">
            <div className="flex flex-col md:flex-row justify-between items-end gap-12">
              <div className="space-y-8">
                <h3 className="font-display text-6xl md:text-8xl font-bold tracking-tighter leading-[0.8]">AMBITIOUS?<br />LET'S TALK.</h3>
                <div className="flex gap-8">
                  <a href="#" className="flex items-center gap-2 text-sm font-display font-medium border-b border-black pb-1 hover:opacity-60 transition-opacity">
                    LEASING DECK (PDF) <ExternalLink size={14} />
                  </a>
                  <a href="#" className="flex items-center gap-2 text-sm font-display font-medium border-b border-black pb-1 hover:opacity-60 transition-opacity">
                    SPONSORSHIP TIERS <ExternalLink size={14} />
                  </a>
                </div>
              </div>
              
              <div className="text-right space-y-2">
                <div className="text-[10px] uppercase tracking-widest font-bold">Inquiries</div>
                <div className="text-2xl font-display">leasing@americandream.com</div>
                <div className="text-brand-secondary text-sm">East Rutherford, NJ 07073</div>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
