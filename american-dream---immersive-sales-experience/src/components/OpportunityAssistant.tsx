import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Loader2 } from 'lucide-react';

export function OpportunityAssistant() {
  const [industry, setIndustry] = useState('');
  const [brand, setBrand] = useState('');
  const [pitch, setPitch] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);

  const generatePitch = async () => {
    if (!industry || !brand) return;
    setLoading(true);
    setPitch(null);
    
    try {
      const response = await fetch('/api/analyze-opportunity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ industry, brandName: brand }),
      });
      const data = await response.json();
      setPitch(data.pitch);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto glass p-8 rounded-2xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles size={120} />
      </div>

      <div className="relative z-10">
        <h3 className="font-display font-medium text-2xl mb-2">Tailored Opportunity Analysis</h3>
        <p className="text-brand-secondary text-sm mb-6">
          Generate an AI-powered pitch for your specific brand and retail category.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-brand-secondary">Industry</label>
            <input 
              type="text" 
              placeholder="e.g. Luxury Watches"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/20 transition-colors"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-brand-secondary">Brand Name</label>
            <input 
              type="text" 
              placeholder="e.g. Zenith"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/20 transition-colors"
            />
          </div>
        </div>

        <button
          onClick={generatePitch}
          disabled={loading || !industry || !brand}
          className="w-full py-4 bg-white text-black font-display font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              <Send size={18} />
              <span>Generate Strategic Brief</span>
            </>
          )}
        </button>

        <AnimatePresence>
          {pitch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-8 space-y-4"
            >
              <div className="w-full h-px bg-white/10" />
              {pitch.map((point, index) => (
                <motion.div 
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-xs font-bold">
                    {index + 1}
                  </div>
                  <p className="text-brand-secondary leading-relaxed">
                    {point}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
