import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shield,
  Zap,
  Target,
  Users,
  Gamepad2,
  Brain,
  Trophy,
  ChevronRight,
  ScanSearch,
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { platformStats, testimonials } from '@/data/testimonials';

const features = [
  {
    icon: ScanSearch,
    title: 'Scam Check Scanner',
    desc: 'Paste suspicious emails, WhatsApp texts, or job offers for instant threat analysis.',
  },
  {
    icon: Gamepad2,
    title: 'Interactive Mini-Games',
    desc: 'Learn phishing detection, password security, and networking through hands-on simulations.',
  },
  {
    icon: Brain,
    title: 'AI Mentor Ghost',
    desc: 'Get hints, explanations, and beginner-friendly answers from your holographic guide.',
  },
  {
    icon: Trophy,
    title: 'Gamified Progression',
    desc: 'Earn XP, level up, unlock badges, and climb the global leaderboard.',
  },
  {
    icon: Target,
    title: 'Career-Ready Skills',
    desc: 'Build foundations for security certifications and real-world cyber roles.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export function LandingPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 cyber-grid-bg opacity-50" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl text-center"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <Shield className="w-20 h-20 text-cyber-cyan mx-auto drop-shadow-[0_0_30px_rgba(34,211,238,0.6)]" />
          </motion.div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
            <span className="neon-text">CYBER</span>QUEST
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-2">
            Learn Cybersecurity Through Interactive Challenges
          </p>
          <p className="text-gray-500 max-w-2xl mx-auto mb-10">
            Master phishing defense, password security, fake website detection, and networking
            basics — no boring lectures, just missions that feel like a hacker simulator.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" glow className="w-full sm:w-auto">
                Start Learning
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/scam-check">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                <ScanSearch className="w-5 h-5" />
                Scam Check
              </Button>
            </Link>
            <Link to="/challenges">
              <Button variant="ghost" size="lg" className="w-full sm:w-auto">
                <Zap className="w-5 h-5" />
                Play Challenges
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 py-20">
        <motion.h2 {...fadeUp} className="font-display text-3xl text-center mb-12 neon-text">
          Why CyberQuest?
        </motion.h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} {...fadeUp} transition={{ delay: i * 0.1 }}>
              <GlassPanel hover className="h-full">
                <f.icon className="w-10 h-10 text-cyber-cyan mb-4" />
                <h3 className="font-display text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="max-w-7xl mx-auto px-4 py-16">
        <GlassPanel className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {platformStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="font-display text-3xl sm:text-4xl text-cyber-cyan">{s.value}</p>
              <p className="text-gray-500 text-sm mt-1">{s.label}</p>
            </motion.div>
          ))}
        </GlassPanel>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 py-20">
        <motion.h2 {...fadeUp} className="font-display text-3xl text-center mb-12">
          Trusted by <span className="text-cyber-purple">Learners</span>
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.id} {...fadeUp} transition={{ delay: i * 0.15 }}>
              <GlassPanel hover>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-cyber-warning text-sm">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-300 text-sm italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyber-cyan/20 flex items-center justify-center font-display text-cyber-cyan text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 py-20 text-center">
        <GlassPanel className="border-cyber-cyan/30">
          <Users className="w-12 h-12 text-cyber-cyan mx-auto mb-4" />
          <h2 className="font-display text-2xl mb-3">Ready to become a cyber operative?</h2>
          <p className="text-gray-400 mb-6">Join thousands learning security skills the fun way.</p>
          <Link to="/signup">
            <Button size="lg" glow>
              Create Free Account
            </Button>
          </Link>
        </GlassPanel>
      </section>
    </Layout>
  );
}
