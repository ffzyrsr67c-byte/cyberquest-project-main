import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { GhostMessage } from '@/services/ghost/types';

interface GhostMessageBubbleProps {
  message: GhostMessage;
  animateTyping?: boolean;
}

/** Simple markdown: **bold** */
function formatContent(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="text-cyber-cyan font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function GhostMessageBubble({ message, animateTyping = false }: GhostMessageBubbleProps) {
  const [displayed, setDisplayed] = useState(animateTyping ? '' : message.content);
  const isUser = message.role === 'user';

  useEffect(() => {
    if (!animateTyping || isUser) {
      setDisplayed(message.content);
      return;
    }

    setDisplayed('');
    let i = 0;
    const interval = setInterval(() => {
      i += 2;
      setDisplayed(message.content.slice(0, i));
      if (i >= message.content.length) clearInterval(interval);
    }, 12);

    return () => clearInterval(interval);
  }, [message.content, animateTyping, isUser]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/25 rounded-br-md'
            : 'bg-gradient-to-br from-cyber-purple/15 to-cyber-bg/40 text-gray-200 border border-cyber-purple/30 rounded-bl-md shadow-[0_0_20px_rgba(168,85,247,0.08)]'
        }`}
      >
        {!isUser && (
          <span className="block text-[9px] font-display text-cyber-purple tracking-widest mb-1">
            GHOST · MENTOR
          </span>
        )}
        {formatContent(displayed)}
        {animateTyping && displayed.length < message.content.length && (
          <span className="inline-block w-1.5 h-4 ml-0.5 bg-cyber-cyan animate-pulse align-middle" />
        )}
      </div>
    </motion.div>
  );
}
