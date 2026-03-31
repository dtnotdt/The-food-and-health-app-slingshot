// ========================================
// NOURIQ — Streak & Calendar Hub
// ========================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';

export default function Streaks() {
  const { selectedProfile, getProfileStreaks, getProfileLogs, logMeal } = useNouriq();
  const [selectedDay, setSelectedDay] = useState(null);
  const [showLogModal, setShowLogModal] = useState(false);

  const streaks = getProfileStreaks();
  const logs = getProfileLogs();
  const profile = selectedProfile || { name: 'User', color: '#A8E063' };

  const streakCards = [
    { emoji: '🔥', name: 'Healthy Eating', current: streaks.current, best: streaks.best, color: '#FF6B35' },
    { emoji: '🥗', name: 'Lunch Streak', current: streaks.lunchStreak || 0, best: 12, color: '#A8E063' },
    { emoji: '💧', name: 'Hydration', current: streaks.hydrationStreak || 0, best: 10, color: '#74B9FF' },
    { emoji: '🚫', name: 'No Junk', current: streaks.noJunkStreak || 0, best: 8, color: '#FF6B9D' },
    { emoji: '💪', name: 'Protein Goal', current: streaks.proteinStreak || 0, best: 9, color: '#FFB347' },
    { emoji: '🌙', name: 'No Late Night', current: streaks.noLateNight || 0, best: 6, color: '#A29BFE' },
  ];

  // Calendar generation
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const monthName = new Date(currentYear, currentMonth).toLocaleDateString('en', { month: 'long', year: 'numeric' });

  const getDayStatus = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const log = logs[dateStr];
    if (!log) return 'empty';
    const mealsLogged = [log.breakfast, log.lunch, log.dinner, log.snack].filter(Boolean).length;
    const score = log.nourish_score || 0;
    if (mealsLogged === 4 && (log.waterMl || 0) >= 2000 && score >= 80) return 'gold';
    if (score >= 65) return 'green';
    if (score >= 40) return 'yellow';
    return 'gray';
  };

  const getDayEmojis = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const log = logs[dateStr];
    if (!log) return '';
    const emojis = [];
    if (log.breakfast) emojis.push('🍳');
    if (log.lunch) emojis.push('🥗');
    if (log.dinner) emojis.push('🍛');
    if ((log.waterMl || 0) >= 2000) emojis.push('💧');
    return emojis.join('');
  };

  const statusColors = {
    gold: 'linear-gradient(135deg, rgba(255,217,61,0.3), rgba(255,149,0,0.2))',
    green: 'linear-gradient(135deg, rgba(168,224,99,0.2), rgba(86,171,47,0.15))',
    yellow: 'linear-gradient(135deg, rgba(255,217,61,0.15), rgba(255,179,71,0.1))',
    gray: 'rgba(255,255,255,0.04)',
    empty: 'transparent',
  };

  const statusBorders = {
    gold: '2px solid rgba(255,217,61,0.4)',
    green: '1px solid rgba(168,224,99,0.2)',
    yellow: '1px solid rgba(255,217,61,0.15)',
    gray: '1px solid rgba(255,255,255,0.06)',
    empty: '1px solid rgba(255,255,255,0.04)',
  };

  const isToday = (day) => {
    return day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
  };

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
          Streaks & Calendar 📅
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '24px' }}>
          Track your consistency and build healthy habits
        </p>
      </motion.div>

      {/* Streak Cards */}
      <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '32px', WebkitOverflowScrolling: 'touch' }}>
        {streakCards.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="card" style={{ padding: '20px', minWidth: '160px', flexShrink: 0, textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{s.emoji}</div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>{s.name}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: s.color }}>{s.current}</div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)' }}>Best: {s.best}</div>
          </motion.div>
        ))}
      </div>

      {/* Calendar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="card" style={{ padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <button className="btn btn-secondary" style={{ padding: '8px 14px' }}
            onClick={() => { if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); } else setCurrentMonth(currentMonth - 1); }}>
            ←
          </button>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{monthName}</h2>
          <button className="btn btn-secondary" style={{ padding: '8px 14px' }}
            onClick={() => { if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); } else setCurrentMonth(currentMonth + 1); }}>
            →
          </button>
        </div>

        {/* Day Headers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} style={{ textAlign: 'center', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', padding: '6px 0', fontWeight: 600 }}>{d}</div>
          ))}
        </div>

        {/* Day Cells */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
          {Array.from({ length: firstDayOfMonth }, (_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const status = getDayStatus(day);
            const emojis = getDayEmojis(day);
            return (
              <motion.div
                key={day}
                whileHover={{ scale: 1.1 }}
                onClick={() => setSelectedDay(selectedDay === day ? null : day)}
                style={{
                  aspectRatio: '1', borderRadius: '10px', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                  background: statusColors[status],
                  border: isToday(day) ? '2px solid #A8E063' : statusBorders[status],
                  position: 'relative',
                  animation: isToday(day) ? 'pulse-glow 2s ease-in-out infinite' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                <span style={{ fontSize: '0.8rem', fontWeight: isToday(day) ? 700 : 500, color: status === 'empty' ? 'rgba(255,255,255,0.2)' : '#fff' }}>{day}</span>
                <span style={{ fontSize: '0.45rem', lineHeight: 1 }}>{emojis}</span>
                {status === 'gold' && <span style={{ position: 'absolute', top: '-2px', right: '-2px', fontSize: '0.5rem' }}>⭐</span>}
              </motion.div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { color: 'rgba(255,217,61,0.3)', label: 'Perfect day', border: 'rgba(255,217,61,0.4)' },
            { color: 'rgba(168,224,99,0.2)', label: 'Mostly healthy', border: 'rgba(168,224,99,0.2)' },
            { color: 'rgba(255,217,61,0.15)', label: 'Partial', border: 'rgba(255,217,61,0.15)' },
            { color: 'rgba(255,255,255,0.04)', label: 'Missed', border: 'rgba(255,255,255,0.06)' },
          ].map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: l.color, border: `1px solid ${l.border}` }} />
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{l.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Log Today */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        style={{ textAlign: 'center' }}>
        <button className="btn btn-primary btn-lg" onClick={() => setShowLogModal(true)}>
          📝 Log Today's Meals
        </button>
      </motion.div>

      {/* Quick Log Modal */}
      <AnimatePresence>
        {showLogModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-overlay" onClick={() => setShowLogModal(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="modal" onClick={e => e.stopPropagation()}>
              <h3 style={{ fontWeight: 700, marginBottom: '20px' }}>Quick Log Today 📝</h3>
              {['breakfast', 'lunch', 'dinner', 'snack'].map(meal => (
                <div key={meal} style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '4px', display: 'block', textTransform: 'capitalize' }}>
                    {meal === 'breakfast' ? '🍳' : meal === 'lunch' ? '🥗' : meal === 'dinner' ? '🍛' : '🍎'} {meal}
                  </label>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {['Oats', 'Dal rice', 'Chapati', 'Salad', 'Fruits', 'Smoothie'].map(item => (
                      <button key={item} className="badge badge-lime" style={{ cursor: 'pointer', border: 'none', padding: '6px 12px' }}
                        onClick={() => { logMeal(meal, item); }}>
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button className="btn btn-secondary btn-full" style={{ marginTop: '12px' }} onClick={() => setShowLogModal(false)}>Done ✅</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
