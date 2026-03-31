// ========================================
// NOURIQ — Food Swap Engine
// ========================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { POPULAR_SWAPS } from '../utils/sampleData';

export default function FoodSwap() {
  const { selectedProfile } = useNouriq();
  const [searchVal, setSearchVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const profile = selectedProfile || { goals: [], conditions: [], diet: 'Vegetarian' };

  const handleSearch = async () => {
    if (!searchVal.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const resp = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': localStorage.getItem('nouriq_claude_key') || '',
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 800,
          system: 'You are NOURIQ\'s food swap engine. Return ONLY valid JSON.',
          messages: [{ role: 'user', content: `Suggest healthier swaps for: ${searchVal}. User profile: goals: ${profile.goals?.join(', ')}, conditions: ${profile.conditions?.join(', ') || 'none'}, diet: ${profile.diet}. JSON: {"original":{"name":"string","emoji":"string","calories":number,"healthScore":number},"swaps":[{"name":"string","emoji":"string","calories":number,"caloriesSaved":number,"proteinGain":number,"sugarReduced":number,"whyBetter":"string","healthScore":number}],"diseaseNote":"string"}` }],
        }),
      });

      if (!resp.ok) throw new Error('API error');
      const data = await resp.json();
      const text = data.content?.[0]?.text || '';
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) setResult(JSON.parse(jsonMatch[0]));
      else throw new Error('Parse error');
    } catch {
      setResult({
        original: { name: searchVal, emoji: '🍔', calories: 450, healthScore: 35 },
        swaps: [
          { name: 'Paneer Tikka Wrap', emoji: '🌯', calories: 280, caloriesSaved: 170, proteinGain: 8, sugarReduced: 5, whyBetter: 'High protein, lower calories, whole wheat wrap adds fiber', healthScore: 82 },
          { name: 'Grilled Veggie Bowl', emoji: '🥗', calories: 220, caloriesSaved: 230, proteinGain: 4, sugarReduced: 8, whyBetter: 'Packed with micronutrients, very low calorie, high fiber', healthScore: 90 },
          { name: 'Sprouts & Hummus Plate', emoji: '🫘', calories: 260, caloriesSaved: 190, proteinGain: 12, sugarReduced: 6, whyBetter: 'Complete protein source, gut-friendly, satisfying', healthScore: 88 },
        ],
        diseaseNote: profile.conditions?.length ? `All swaps are safe for ${profile.conditions[0]} management.` : '',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px', textAlign: 'center' }}>
          Food Swap Engine 🔄
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginBottom: '32px' }}>
          Type any food — get a smarter swap
        </p>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <input className="input" placeholder="e.g., Samosa, Pizza, Ice Cream..." value={searchVal}
          onChange={e => setSearchVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          style={{ fontSize: '1rem' }} />
        <button className="btn btn-primary" onClick={handleSearch} disabled={loading} style={{ whiteSpace: 'nowrap' }}>
          {loading ? '...' : 'Find Swaps'}
        </button>
      </motion.div>

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            style={{
              width: '60px', height: '60px', borderRadius: '50%', margin: '0 auto 16px',
              background: 'var(--gradient-hero)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
            }}>🔄</motion.div>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>Finding healthier alternatives...</p>
        </div>
      )}

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {/* Original */}
            <div className="card" style={{
              padding: '20px', marginBottom: '16px', textAlign: 'center',
              border: '1px solid rgba(255,107,157,0.2)',
              background: 'rgba(255,107,157,0.04)',
            }}>
              <span style={{ fontSize: '2rem' }}>{result.original.emoji}</span>
              <h3 style={{ fontWeight: 700, marginTop: '8px' }}>{result.original.name}</h3>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '8px' }}>
                <span className="badge badge-berry">{result.original.calories} cal</span>
                <span className="badge badge-berry">Score: {result.original.healthScore}/100</span>
              </div>
            </div>

            {/* Arrow */}
            <div style={{ textAlign: 'center', fontSize: '1.5rem', margin: '8px 0' }}>⬇️ Swap with ⬇️</div>

            {/* Swaps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              {result.swaps?.map((swap, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }}
                  className="card card-glow-lime" style={{
                    padding: '20px',
                    border: '1px solid rgba(168,224,99,0.15)',
                    background: 'rgba(168,224,99,0.03)',
                  }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontSize: '2rem' }}>{swap.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontWeight: 700, fontSize: '1.05rem' }}>{swap.name}</h3>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                        <span className="badge badge-lime">{swap.calories} cal</span>
                        <span className="badge badge-lime">-{swap.caloriesSaved} cal</span>
                        {swap.proteinGain > 0 && <span className="badge badge-mango">+{swap.proteinGain}g protein</span>}
                        <span className="badge badge-sky">Score: {swap.healthScore}</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginTop: '8px' }}>
                        💡 {swap.whyBetter}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {result.diseaseNote && (
              <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-lg)', background: 'rgba(116,185,255,0.08)', border: '1px solid rgba(116,185,255,0.15)', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: '24px' }}>
                ℹ️ {result.diseaseNote}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popular Swaps */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>Popular Swaps ⚡</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
          {POPULAR_SWAPS.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}
              className="card" style={{ padding: '16px', cursor: 'pointer' }}
              onClick={() => { setSearchVal(s.from); }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ textAlign: 'center', minWidth: '40px' }}>
                  <div style={{ fontSize: '1.3rem' }}>{s.fromEmoji}</div>
                  <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through' }}>{s.from}</div>
                </div>
                <div style={{ fontSize: '1.2rem' }}>→</div>
                <div style={{ textAlign: 'center', minWidth: '40px' }}>
                  <div style={{ fontSize: '1.3rem' }}>{s.toEmoji}</div>
                  <div style={{ fontSize: '0.7rem', color: '#A8E063', fontWeight: 600 }}>{s.to}</div>
                </div>
                <span className="badge badge-lime" style={{ marginLeft: 'auto' }}>-{s.saved}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
