import { useState, type ReactNode } from 'react';
import { Menu } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Sidebar } from './Sidebar';
import { ParticleBackground } from '@/components/ui/ParticleBackground';
import { GhostAssistant } from '@/components/ghost/GhostAssistant';
import { useAuth } from '@/context/AuthContext';

interface LayoutProps {
  children: ReactNode;
  showGhost?: boolean;
  showParticles?: boolean;
  /** Show app sidebar (dashboard, scam-check, etc.) */
  showSidebar?: boolean;
}

export function Layout({
  children,
  showGhost = true,
  showParticles = true,
  showSidebar = false,
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const withSidebar = showSidebar && user;

  return (
    <div className="relative min-h-screen flex flex-col">
      {showParticles && <ParticleBackground density={50} />}
      <Navbar onMenuClick={withSidebar ? () => setSidebarOpen(true) : undefined} />
      <div className="relative z-10 flex flex-1 pt-16">
        {withSidebar && (
          <Sidebar mobileOpen={sidebarOpen} onMobileClose={() => setSidebarOpen(false)} />
        )}
        <div className="flex-1 flex flex-col min-w-0">
          {withSidebar && (
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden fixed bottom-24 left-4 z-30 p-3 rounded-xl glass-panel border-cyber-cyan/30 text-cyber-cyan"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </div>
      {showGhost && <GhostAssistant />}
    </div>
  );
}
