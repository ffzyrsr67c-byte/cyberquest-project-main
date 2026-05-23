import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { appNavItems } from '@/config/navigation';
import { useAuth } from '@/context/AuthContext';

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const location = useLocation();
  const { user } = useAuth();

  const items = appNavItems.filter((item) => item.sidebar);

  const navContent = (
    <nav className="flex flex-col gap-1 p-4">
      <p className="text-[10px] uppercase tracking-widest text-gray-600 px-3 mb-2">Command Menu</p>
      {items.map((item) => {
        const active = location.pathname === item.to;
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onMobileClose}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              active
                ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30 shadow-neon'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Icon className="w-5 h-5 shrink-0" />
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyber-purple/30 text-cyber-purple border border-cyber-purple/40">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  if (!user) return null;

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 border-r border-cyber-border/50 bg-cyber-bg/60 backdrop-blur-xl min-h-[calc(100vh-4rem)]">
        {navContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="lg:hidden fixed inset-0 z-50 bg-black/60"
          onClick={onMobileClose}
        >
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            onClick={(e) => e.stopPropagation()}
            className="w-64 h-full bg-cyber-bg border-r border-cyber-border shadow-2xl"
          >
            <div className="flex justify-between items-center p-4 border-b border-cyber-border">
              <span className="font-display text-sm text-cyber-cyan">MENU</span>
              <button type="button" onClick={onMobileClose} className="text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            {navContent}
          </motion.aside>
        </motion.div>
      )}
    </>
  );
}
