// ========================================
// NOURIQ — Nori Mascot (Global Component)
// ========================================

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IDLE_MESSAGES = [
  "Don't forget to hydrate! 💧",
  "One smart meal at a time 🌱",
  "You're doing amazing today! ✨",
  "Remember: progress, not perfection 💚",
  "Fuel your body, fuel your mind 🧠",
  "Small changes, big results 🔥",
];

export default function NoriMascot({ state = 'happy', message = null }) {
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleText, setBubbleText] = useState('');

  useEffect(() => {
    if (message) {
      setBubbleText(message);
      setShowBubble(true);
      const t = setTimeout(() => setShowBubble(false), 4000);
      return () => clearTimeout(t);
    }
  }, [message]);

  // Idle message timer
  useEffect(() => {
    const interval = setInterval(() => {
      if (!showBubble) {
        const msg = IDLE_MESSAGES[Math.floor(Math.random() * IDLE_MESSAGES.length)];
        setBubbleText(msg);
        setShowBubble(true);
        setTimeout(() => setShowBubble(false), 4000);
      }
    }, 45000);
    return () => clearInterval(interval);
  }, [showBubble]);

  const stateConfig = {
    happy: { emoji: '😊', glow: 'rgba(168, 224, 99, 0.4)', anim: 'bounce' },
    excited: { emoji: '🎉', glow: 'rgba(255, 217, 61, 0.5)', anim: 'bounce-fast' },
    sleepy: { emoji: '😴', glow: 'rgba(162, 155, 254, 0.3)', anim: 'pulse' },
    thinking: { emoji: '🤔', glow: 'rgba(116, 185, 255, 0.4)', anim: 'spin' },
  };

  const config = stateConfig[state] || stateConfig.happy;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '8px',
      pointerEvents: 'none',
    }}>
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '16px',
              padding: '10px 16px',
              maxWidth: '220px',
              fontSize: '0.85rem',
              color: '#fff',
              lineHeight: 1.4,
              pointerEvents: 'auto',
            }}
          >
            {bubbleText}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        onClick={() => {
          const msg = IDLE_MESSAGES[Math.floor(Math.random() * IDLE_MESSAGES.length)];
          setBubbleText(msg);
          setShowBubble(true);
          setTimeout(() => setShowBubble(false), 4000);
        }}
        animate={
          config.anim === 'bounce' ? { y: [0, -6, 0] } :
          config.anim === 'bounce-fast' ? { y: [0, -10, 0], scale: [1, 1.1, 1] } :
          config.anim === 'spin' ? { rotate: [0, 5, -5, 0] } :
          { scale: [1, 1.05, 1] }
        }
        transition={{ duration: config.anim === 'bounce-fast' ? 0.6 : 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #A8E063, #FFB347, #FF6B9D)',
          backgroundSize: '200% 200%',
          animation: 'gradient-rotate 4s ease infinite',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.6rem',
          boxShadow: `0 0 30px ${config.glow}`,
          cursor: 'pointer',
          pointerEvents: 'auto',
          border: '2px solid rgba(255, 255, 255, 0.2)',
        }}
      >
        {config.emoji}
      </motion.div>
    </div>
  );
}
