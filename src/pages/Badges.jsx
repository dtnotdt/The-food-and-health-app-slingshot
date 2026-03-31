// ========================================
// NOURIQ — Badges & Gamification
// ========================================

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { ALL_BADGES } from '../utils/sampleData';

export default function Badges() {
  const { getProfileBadges, selectedProfile } = useNouriq();
  const earnedBadges = getProfileBadges();
  const [showCelebration, setShowCelebration] = useState(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const profile = selectedProfile || { name: 'User' };

  useEffect(() => {
    if (!hasAnimated && earnedBadges.length > 0) {
      setHasAnimated(true);
    }
  }, []);

  const totalEarned = earnedBadges.length;
  const totalBadges = ALL_BADGES.length;
  const progress = (totalEarned / totalBadges) * 100;

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
          Badges & Achievements 🏆
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '24px' }}>
          {totalEarned}/{totalBadges} badges earned — keep going, {profile.name}!
        </p>
      </motion.div>

      {/* Progress Bar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="card" style={{ padding: '20px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>Achievement Progress</span>
          <span className="gradient-text" style={{ fontWeight: 700 }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ height: '8px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: '100%', borderRadius: '4px', background: 'var(--gradient-hero)' }}
          />
        </div>
      </motion.div>

      {/* Badge Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '16px',
      }}>
        {ALL_BADGES.map((badge, i) => {
          const earned = earnedBadges.includes(badge.id);
          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card"
              onClick={() => earned && setShowCelebration(badge)}
              style={{
                padding: '24px', textAlign: 'center', cursor: earned ? 'pointer' : 'default',
                background: earned ? 'rgba(168,224,99,0.06)' : 'rgba(255,255,255,0.02)',
                border: earned ? '1px solid rgba(168,224,99,0.15)' : '1px solid rgba(255,255,255,0.05)',
                position: 'relative', overflow: 'hidden',
                filter: earned ? 'none' : 'grayscale(0.8)',
                opacity: earned ? 1 : 0.5,
              }}
              whileHover={earned ? { scale: 1.03, boxShadow: '0 0 30px rgba(168,224,99,0.2)' } : {}}
            >
              {/* Lock overlay */}
              {!earned && (
                <div style={{
                  position: 'absolute', top: '8px', right: '8px',
                  fontSize: '0.8rem', opacity: 0.5,
                }}>🔒</div>
              )}

              {/* Glow effect for earned */}
              {earned && (
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'radial-gradient(circle at center, rgba(168,224,99,0.08) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }} />
              )}

              <div style={{ fontSize: '2.5rem', marginBottom: '12px', position: 'relative' }}>
                {badge.emoji}
                {earned && <span style={{ position: 'absolute', top: '-4px', right: '-4px', fontSize: '0.8rem' }}>✅</span>}
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '6px' }}>{badge.name}</h3>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>{badge.desc}</p>

              {/* Progress bar for unearned */}
              {!earned && (
                <div style={{ marginTop: '12px' }}>
                  <div style={{ height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', borderRadius: '2px', background: 'var(--gradient-hero)',
                      width: `${Math.min(Math.random() * 80, 90)}%`,
                    }} />
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Celebration Modal */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="modal-overlay" onClick={() => setShowCelebration(null)}>
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="modal"
              onClick={e => e.stopPropagation()}
              style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}
            >
              {/* Confetti */}
              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
                {['🍎', '🥑', '🌟', '✨', '🎉', '💚', '🔥', '👑'].map((e, i) => (
                  <div key={i} style={{
                    position: 'absolute', left: `${10 + i * 12}%`, top: '-10%',
                    fontSize: '1.2rem',
                    animation: `confetti-fall ${2 + Math.random() * 2}s ${i * 0.15}s linear forwards`,
                  }}>{e}</div>
                ))}
              </div>

              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5 }}
                style={{
                  width: '100px', height: '100px', borderRadius: '50%', margin: '0 auto 20px',
                  background: 'linear-gradient(135deg, rgba(168,224,99,0.2), rgba(255,217,61,0.15))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '3rem', boxShadow: '0 0 40px rgba(255,217,61,0.3)',
                }}>
                {showCelebration.emoji}
              </motion.div>

              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>Badge Earned! 🏆</h2>
              <h3 className="gradient-text" style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>{showCelebration.name}</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>{showCelebration.desc}</p>

              <div className="card" style={{ padding: '12px', background: 'rgba(168,224,99,0.05)', marginBottom: '20px' }}>
                <span style={{ fontSize: '1.2rem' }}>😊</span>
                <p style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.6)', marginTop: '4px' }}>
                  "Amazing work, {profile.name}! You've earned this! Keep nourishing yourself! ✨"
                </p>
              </div>

              <button className="btn btn-primary btn-full" onClick={() => setShowCelebration(null)}>
                Awesome! 🎉
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
