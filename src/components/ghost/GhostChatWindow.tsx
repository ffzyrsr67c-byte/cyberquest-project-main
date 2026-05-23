import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Minimize2 } from 'lucide-react';
import { useGhost } from '@/context/GhostContext';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { GhostMessageBubble } from './GhostMessageBubble';
import { GhostTypingIndicator } from './GhostTypingIndicator';
import { GhostQuickSuggestions } from './GhostQuickSuggestions';

export function GhostChatWindow() {
  const {
    isOpen,
    close,
    messages,
    isTyping,
    suggestions,
    sendMessage,
    sendSuggestion,
    sessionContext,
  } = useGhost();

  const [input, setInput] = useState('');
  const [lastAnimatedId, setLastAnimatedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    const last = messages[messages.length - 1];
    if (last?.role === 'assistant' && last.id !== lastAnimatedId) {
      setLastAnimatedId(last.id);
    }
  }, [messages, lastAnimatedId]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const challengeLabel =
    sessionContext.challengeTitle ?? (sessionContext.page === 'scam-check' ? 'Scam Check' : null);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-end justify-end p-4 sm:p-6 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="w-full max-w-md pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassPanel className="border-cyber-purple/40 shadow-neon-purple overflow-hidden p-0 flex flex-col max-h-[min(85vh,640px)]">
              {/* Header */}
              <div className="relative px-4 py-3 border-b border-cyber-border bg-gradient-to-r from-cyber-purple/25 via-cyber-bg/80 to-cyber-cyan/10">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyber-cyan/10 rounded-full blur-2xl" />
                  <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-cyber-purple/20 rounded-full blur-2xl" />
                </div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-11 h-11">
                      <span className="absolute inset-0 rounded-full bg-cyber-cyan/30 animate-ping opacity-40" />
                      <div className="relative w-full h-full rounded-full bg-gradient-to-br from-cyber-purple to-cyber-cyan p-[2px]">
                        <div className="w-full h-full rounded-full bg-cyber-bg flex items-center justify-center">
                          <div className="w-5 h-5 rounded-full bg-cyber-cyan/80 shadow-neon" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="font-display text-sm text-cyber-cyan tracking-wider">GHOST</p>
                      <p className="text-[10px] text-gray-500">
                        {challengeLabel ? `Assisting · ${challengeLabel}` : 'Cybersecurity Mentor'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={close}
                      className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
                      aria-label="Minimize"
                    >
                      <Minimize2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={close}
                      className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
                      aria-label="Close"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[280px] max-h-[380px] cyber-grid-bg">
                {messages.map((msg) => (
                  <GhostMessageBubble
                    key={msg.id}
                    message={msg}
                    animateTyping={msg.role === 'assistant' && msg.id === lastAnimatedId}
                  />
                ))}
                {isTyping && <GhostTypingIndicator />}
                <div ref={bottomRef} />
              </div>

              <GhostQuickSuggestions
                suggestions={suggestions}
                onSelect={sendSuggestion}
                disabled={isTyping}
              />

              {/* Input */}
              <div className="p-3 border-t border-cyber-border bg-cyber-bg/40">
                <div className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                    placeholder="Ask Ghost anything..."
                    disabled={isTyping}
                    className="flex-1 bg-cyber-bg/80 border border-cyber-border rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-cyber-purple focus:shadow-[0_0_15px_rgba(168,85,247,0.2)] disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    disabled={isTyping || !input.trim()}
                    className="p-2.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-cyan text-cyber-bg disabled:opacity-40 hover:shadow-neon transition-shadow"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-[9px] text-gray-600 mt-2 text-center uppercase tracking-widest">
                  Mock AI · Educational only
                </p>
              </div>
            </GlassPanel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
