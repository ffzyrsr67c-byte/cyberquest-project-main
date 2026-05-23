import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogOut, User } from 'lucide-react';
import { CyberQuestLogo } from '@/components/brand/CyberQuestLogo';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/lib/firebase/authService';
import { Button } from '@/components/ui/Button';
import { appNavItems, publicNavItems } from '@/config/navigation';

interface NavbarProps {
  onMenuClick?: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { user, setUser, setProfile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const links = user
    ? appNavItems.filter((item) => item.navbar)
    : publicNavItems.filter((item) => item.navbar);

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
    setProfile(null);
    navigate('/');
  };

  const NavLink = ({ to, label, badge }: { to: string; label: string; badge?: string }) => {
    const isHash = to.startsWith('/#');
    const isActive = !isHash && location.pathname === to;
    const className = `text-sm font-medium transition-colors hover:text-cyber-cyan flex items-center gap-1.5 ${
      isActive ? 'text-cyber-cyan' : 'text-gray-400'
    }`;

    if (isHash) {
      return (
        <a href={to} className={className}>
          {label}
        </a>
      );
    }

    return (
      <Link to={to} className={className} onClick={() => setOpen(false)}>
        {label}
        {badge && (
          <span className="text-[9px] px-1 py-0.5 rounded bg-cyber-purple/30 text-cyber-purple">
            {badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 border-b border-cyber-border/50 backdrop-blur-xl bg-cyber-bg/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            {onMenuClick && (
              <button
                type="button"
                onClick={onMenuClick}
                className="lg:hidden p-2 text-cyber-cyan"
                aria-label="Open sidebar"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <CyberQuestLogo size="sm" />
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} label={link.label} badge={link.badge} />
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link to="/profile" className="flex items-center gap-2 text-sm text-gray-300">
                  <User className="w-4 h-4" />
                  {user.displayName ?? 'Agent'}
                </Link>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" glow>
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-cyber-cyan"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-cyber-border bg-cyber-bg/95"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} label={link.label} badge={link.badge} />
              ))}
              {!user && (
                <div className="flex gap-2 pt-2">
                  <Link to="/login" className="flex-1" onClick={() => setOpen(false)}>
                    <Button variant="secondary" size="sm" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup" className="flex-1" onClick={() => setOpen(false)}>
                    <Button size="sm" className="w-full">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
