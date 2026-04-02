// ========================================
// NOURIQ — Netflix-Style Profile Selection
// ========================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { GOAL_COLORS, DIET_COLORS } from '../utils/sampleData';
import ProgressRing from '../components/ProgressRing';

export default function Profiles() {
  const navigate = useNavigate();
  const { profiles, selectProfile, addProfile, getProfileStreaks } = useNouriq();
  const [showModal, setShowModal] = useState(false);
  const [newProfile, setNewProfile] = useState({ name: '', emoji: '😊', age: '', gender: 'female', diet: 'Vegetarian', goals: [] });

  const handleSelect = (profileId) => {
    selectProfile(profileId);
    navigate('/dashboard');
  };

  const handleAddProfile = () => {
    if (!newProfile.name.trim()) return;
    const profile = {
      id: `profile-${Date.now()}`,
      ...newProfile,
      age: parseInt(newProfile.age) || 20,
      height: 165,
      weight: 60,
      targetWeight: 58,
      type: 'Student',
      allergies: [],
      conditions: [],
      lifestyle: 'home',
      budget: 'moderate',
      activity: 'moderately_active',
      wakeTime: '07:00',
      sleepTime: '23:00',
      color: ['#A8E063', '#FFB347', '#FF6B9D', '#A29BFE', '#74B9FF'][Math.floor(Math.random() * 5)],
    };
    addProfile(profile);
    setShowModal(false);
    setNewProfile({ name: '', emoji: '😊', age: '', gender: 'female', diet: 'Vegetarian', goals: [] });
  };

  const emojis = ['😊', '🌸', '💪', '⚡', '🎓', '🌿', '🌟', '🦋', '🎯', '🔥'];

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--dark-bg)', padding: '60px 20px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Floating particles */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {['🍎', '🥑', '🥕', '🍋', '🫐', '🍇'].map((e, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: `${15 + i * 15}%`,
            top: `${10 + (i % 3) * 30}%`,
            fontSize: '1.5rem',
            opacity: 0.1,
            animation: `float ${4 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}>{e}</div>
        ))}
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '8px' }}>
            Who's <span className="gradient-text">Nourishing</span> Today?
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1rem' }}>
            Select your profile to continue
          </p>
        </motion.div>

        {/* Profile Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '40px',
        }}>
          {profiles.map((p, i) => {
            const streaks = getProfileStreaks(p.id);
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onClick={() => handleSelect(p.id)}
                className="card"
                style={{
                  cursor: 'pointer', textAlign: 'center', padding: '28px 20px',
                  transition: 'all 0.3s ease',
                }}
                whileHover={{ scale: 1.03, boxShadow: `0 0 30px ${p.color}33` }}
              >
                {/* Avatar */}
                <div className="avatar avatar-xl" style={{
                  background: `linear-gradient(135deg, ${p.color}30, ${p.color}10)`,
                  border: `2px solid ${p.color}40`,
                  margin: '0 auto 16px',
                  fontSize: '2.5rem',
                }}>
                  {p.emoji}
                </div>

                {/* Name */}
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>{p.name}</h3>

                {/* Badges */}
                <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {p.primaryGoal && (
                    <span className="badge" style={{
                      background: p.primaryGoal === 'weight_loss' ? 'rgba(255,107,157,0.15)' : p.primaryGoal === 'weight_gain' ? 'rgba(255,179,71,0.15)' : 'rgba(168,224,99,0.15)',
                      color: p.primaryGoal === 'weight_loss' ? '#FF6B9D' : p.primaryGoal === 'weight_gain' ? '#FFB347' : '#A8E063',
                    }}>
                      {p.primaryGoal === 'weight_loss' ? '🔥 Lose' : p.primaryGoal === 'weight_gain' ? '💪 Gain' : '🌿 Nutritional'}
                    </span>
                  )}
                  <span className={`badge ${DIET_COLORS[p.diet] || 'badge-lime'}`}>{p.diet}</span>
                </div>

                {/* Streak */}
                {streaks.current > 0 && (
                  <div style={{ fontSize: '0.9rem', color: '#FFB347', fontWeight: 600 }}>
                    🔥 {streaks.current} days
                  </div>
                )}

                {/* Mini Nourish Ring */}
                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'center' }}>
                  <ProgressRing radius={24} stroke={4} progress={65 + Math.random() * 30} color={p.color}>
                    <span style={{ fontSize: '0.6rem', fontWeight: 700 }}>{Math.floor(65 + Math.random() * 30)}</span>
                  </ProgressRing>
                </div>
              </motion.div>
            );
          })}

          {/* Add Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: profiles.length * 0.08, duration: 0.5 }}
            onClick={() => setShowModal(true)}
            className="card"
            style={{
              cursor: 'pointer', textAlign: 'center', padding: '28px 20px',
              border: '2px dashed rgba(255,255,255,0.15)',
              background: 'transparent',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              minHeight: '220px',
            }}
            whileHover={{ scale: 1.03, borderColor: 'rgba(168, 224, 99, 0.4)' }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '12px', opacity: 0.4 }}>+</div>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>Add Profile</p>
          </motion.div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <button className="btn btn-secondary" onClick={() => { localStorage.removeItem('nouriq_auth'); navigate('/login'); }}>
            Sign Out
          </button>
        </div>
      </div>

      {/* Add Profile Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="modal"
              onClick={e => e.stopPropagation()}
            >
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '24px' }}>
                Add New Profile ✨
              </h2>

              {/* Emoji Picker */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                {emojis.map(e => (
                  <button key={e} onClick={() => setNewProfile({ ...newProfile, emoji: e })}
                    style={{
                      width: '44px', height: '44px', borderRadius: '12px', border: 'none',
                      background: newProfile.emoji === e ? 'rgba(168,224,99,0.2)' : 'rgba(255,255,255,0.05)',
                      fontSize: '1.3rem', cursor: 'pointer',
                      outline: newProfile.emoji === e ? '2px solid #A8E063' : 'none',
                    }}
                  >{e}</button>
                ))}
              </div>

              <input className="input" placeholder="Name" value={newProfile.name}
                onChange={e => setNewProfile({ ...newProfile, name: e.target.value })}
                style={{ marginBottom: '12px' }} />

              <input className="input" placeholder="Age" type="number" value={newProfile.age}
                onChange={e => setNewProfile({ ...newProfile, age: e.target.value })}
                style={{ marginBottom: '12px' }} />

              <select className="select" value={newProfile.diet}
                onChange={e => setNewProfile({ ...newProfile, diet: e.target.value })}
                style={{ marginBottom: '24px' }}>
                {['Vegetarian', 'Vegan', 'Non-Veg', 'Eggetarian', 'Jain', 'Satvik'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleAddProfile}>
                  Create Profile
                </button>
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
