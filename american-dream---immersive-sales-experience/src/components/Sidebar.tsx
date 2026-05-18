import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { 
  Building2, 
  MapPin, 
  ShoppingBag, 
  Star, 
  Utensils, 
  Ticket, 
  MessageSquareShare,
  Compass
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Vision', icon: Compass },
  { id: 'scale', label: 'The Scale', icon: MapPin },
  { id: 'retail', label: 'Retail', icon: ShoppingBag },
  { id: 'luxury', label: 'Luxury', icon: Star },
  { id: 'entertainment', label: 'Experiences', icon: Ticket },
  { id: 'lifestyle', label: 'Lifestyle', icon: Utensils },
  { id: 'venues', label: 'Venues', icon: Building2 },
  { id: 'ai', label: 'Pitch Deck', icon: MessageSquareShare },
];

export function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <motion.nav 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-6"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="group relative flex items-center gap-4 transition-all"
          >
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
              isActive 
                ? "bg-white text-black scale-110 shadow-[0_0_20px_rgba(255,255,255,0.4)]" 
                : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white hover:scale-105"
            )}>
              <Icon size={18} />
            </div>
            
            <span className={cn(
              "absolute left-14 whitespace-nowrap font-display text-sm uppercase tracking-widest transition-all duration-500 opacity-0 group-hover:opacity-100",
              isActive ? "text-white opacity-100 translate-x-0" : "text-white/40 -translate-x-2"
            )}>
              {item.label}
            </span>

            {isActive && (
              <motion.div 
                layoutId="active-indicator"
                className="absolute -left-2 w-1 h-1 bg-white rounded-full"
              />
            )}
          </button>
        );
      })}
    </motion.nav>
  );
}
