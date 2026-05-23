import { motion } from 'framer-motion';
import { ScanSearch } from 'lucide-react';

export function ScamCheckHero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-10"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyber-cyan/10 border border-cyber-cyan/30 mb-4 shadow-neon">
        <ScanSearch className="w-8 h-8 text-cyber-cyan" />
      </div>
      <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
        <span className="neon-text">Scam</span> Check
      </h1>
      <p className="text-gray-400 max-w-2xl mx-auto text-lg">
        Paste suspicious emails, WhatsApp messages, job offers, OTP scams, or bank alerts.
        Our threat scanner detects manipulation tactics and gives you actionable safety guidance.
      </p>
      <p className="text-xs text-gray-600 mt-3 uppercase tracking-widest">
        Mock AI analysis · Educational tool only
      </p>
    </motion.section>
  );
}
