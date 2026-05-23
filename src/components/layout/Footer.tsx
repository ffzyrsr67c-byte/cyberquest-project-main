import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-cyber-border/50 bg-cyber-surface/30 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-6 h-6 text-cyber-cyan" />
              <span className="font-display font-bold">CYBERQUEST</span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs">
              Learn cybersecurity through play. Built for beginners, designed for the future.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <h4 className="font-semibold text-cyber-cyan mb-3">Platform</h4>
              <ul className="space-y-2 text-gray-500">
                <li><Link to="/scam-check" className="hover:text-white">Scam Check</Link></li>
                <li><Link to="/challenges" className="hover:text-white">Challenges</Link></li>
                <li><Link to="/leaderboard" className="hover:text-white">Leaderboard</Link></li>
                <li><Link to="/dashboard" className="hover:text-white">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cyber-cyan mb-3">Coming Soon</h4>
              <ul className="space-y-2 text-gray-500">
                <li>CTF Arena</li>
                <li>Multiplayer Labs</li>
                <li>Community Forums</li>
              </ul>
            </div>
          </div>
        </div>
        <p className="text-center text-gray-600 text-xs mt-10">
          © {new Date().getFullYear()} CyberQuest. Educational demo — not affiliated with any vendor.
        </p>
      </div>
    </footer>
  );
}
