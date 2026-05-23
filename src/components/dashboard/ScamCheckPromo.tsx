import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ScanSearch, ArrowRight } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';

/** Dashboard recommendation card for Scam Check */
export function ScamCheckPromo() {
  return (
    <motion.div whileHover={{ y: -2 }}>
      <Link to="/scam-check">
        <GlassPanel
          hover
          className="border-cyber-purple/30 bg-gradient-to-br from-cyber-purple/10 to-cyber-cyan/5 group"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 group-hover:shadow-neon transition-shadow">
                <ScanSearch className="w-8 h-8 text-cyber-cyan" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display text-lg">Scam Check</h3>
                  <Badge variant="purple">NEW</Badge>
                </div>
                <p className="text-sm text-gray-400 max-w-md">
                  Paste suspicious emails, WhatsApp texts, job offers, or OTP scams for instant
                  threat analysis.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-cyber-cyan shrink-0 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-cyber-warning font-mono mt-4">+25 XP on first scan · Recommended</p>
        </GlassPanel>
      </Link>
    </motion.div>
  );
}
