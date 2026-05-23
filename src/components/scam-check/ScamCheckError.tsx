import { motion } from 'framer-motion';
import { XCircle } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';

interface ScamCheckErrorProps {
  message: string;
}

export function ScamCheckError({ message }: ScamCheckErrorProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <GlassPanel className="border-cyber-danger/40 bg-cyber-danger/5">
        <div className="flex items-center gap-3 text-cyber-danger">
          <XCircle className="w-6 h-6 shrink-0" />
          <div>
            <p className="font-semibold">Analysis Failed</p>
            <p className="text-sm text-gray-400 mt-1">{message}</p>
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
