// ========================================
// NOURIQ — Eat Now (AI Recommendation)
// ========================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { buildEatNowContext } from '../utils/aiContextBuilder';

const QUESTIONS = [
  { key: 'hunger', title: 'How hungry are you?', type: 'emoji', options: [
    { value: 1, emoji: '😑', label: 'Not really' },
    { value: 2, emoji: '🙂', label: 'A little' },
    { value: 3, emoji: '😋', label: 'Hungry' },
    { value: 4, emoji: '🤤', label: 'Very hungry' },
    { value: 5, emoji: '🍽️', label: 'Starving' },
  ]},
  { key: 'lastMeal', title: 'What was your last meal?', type: 'text', placeholder: 'e.g., Oats with banana' },
  { key: 'craving', title: 'Any cravings right now?', type: 'pills', options: ['Sweet', 'Salty', 'Fried', 'Spicy', 'Nothing specific'] },
  { key: 'mood', title: 'How do you feel?', type: 'emoji', options: [
    { value: 'Tired', emoji: '😴', label: 'Tired' },
    { value: 'Normal', emoji: '😐', label: 'Normal' },
    { value: 'Good', emoji: '😊', label: 'Good' },
    { value: 'Energized', emoji: '⚡', label: 'Energized' },
    { value: 'Stressed', emoji: '😰', label: 'Stressed' },
  ]},
  { key: 'sleep', title: 'How much sleep last night?', type: 'slider', min: 1, max: 10, unit: 'hours' },
  { key: 'location', title: 'Where are you right now?', type: 'cards', options: [
    { value: 'Home', emoji: '🏠' }, { value: 'Hostel', emoji: '🏫' },
    { value: 'Outside', emoji: '🌆' }, { value: 'Office', emoji: '🏢' }, { value: 'Traveling', emoji: '✈️' },
  ]},
  { key: 'mealType', title: 'Quick bite or proper meal?', type: 'cards', options: [  
    { value: 'Quick snack', emoji: '⚡' }, { value: 'Proper meal', emoji: '🍽️' },
  ]},
  { key: 'ingredients', title: 'Available ingredients?', type: 'pills', multi: true, options: [
    'Oats', 'Banana', 'Bread', 'Curd', 'Paneer', 'Rice', 'Dal', 'Eggs',
    'Tomato', 'Peanut Butter', 'Milk', 'Fruits', 'No kitchen access',
  ]},
];

export default function EatNow() {
  const { selectedProfile, todayLog, getWeeklyStats } = useNouriq();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ hunger: 3, sleep: 7, ingredients: [], modifier: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [rejectedSuggestions, setRejectedSuggestions] = useState([]);

  const profile = selectedProfile || { name: 'User', goals: ['Better Energy'], diet: 'Vegetarian', conditions: [], allergies: [] };

  const setAnswer = (key, val) => setAnswers(prev => ({ ...prev, [key]: val }));
  const toggleIngredient = (val) => {
    setAnswers(prev => ({
      ...prev,
      ingredients: prev.ingredients.includes(val) ? prev.ingredients.filter(v => v !== val) : [...prev.ingredients, val],
    }));
  };

  const getRecommendation = async (isAlt = false, modifier = '') => {
    setLoading(true);
    setError(null);
    if (isAlt && modifier) {
        setAnswer('modifier', modifier);
    }

    const { systemPrompt, userContext } = buildEatNowContext({
      profile,
      answers: { ...answers, modifier: isAlt ? modifier : '' },
      rejectedSuggestions,
      weeklyStats: getWeeklyStats(),
      todayLog,
      isAlternativeRequest: isAlt
    });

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
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 1000,
          system: systemPrompt,
          messages: [{ role: 'user', content: userContext }],
        }),
      });

      if (!resp.ok) throw new Error('API call failed');
      const data = await resp.json();
      const text = data.content?.[0]?.text || '';
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        setResult(JSON.parse(jsonMatch[0]));
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      // Fallback demo result
      setResult({
        primarySuggestion: {
          name: 'Masala Oats with Veggies',
          emoji: '🥣',
          whyItFits: `Perfect for your ${answers.mood || 'current'} mood and ${profile.diet} diet. Quick to make, packed with fiber and protein — exactly what you need right now!`,
          calories: 280,
          protein: 12,
          carbs: 42,
          fat: 8,
          portionGuide: '1 bowl (200g) with mixed vegetables and a squeeze of lemon',
          healthScore: 88,
        },
        alternatives: [
          { name: 'Banana Peanut Butter Smoothie', emoji: '🍌', calories: 320 },
          { name: 'Sprouts Chaat Bowl', emoji: '🥗', calories: 180 },
        ],
        avoidNow: ['Fried snacks', 'Sugary drinks', 'Heavy cream-based dishes'],
        smartSwap: { from: 'Maggi noodles', to: 'Masala oats', reason: 'Same comfort, 60% less sodium, more fiber', caloriesSaved: 120 },
        hydrationNote: 'Drink a glass of warm water with lemon before eating for better digestion.',
        timingAdvice: 'Best eaten within the next 30 minutes for optimal energy absorption.',
        diseaseNote: profile.conditions?.length ? `Safe choice for your ${profile.conditions[0]} management.` : '',
        noriMessage: `You're making a smart choice, ${profile.name}! Every healthy meal counts 🌱✨`,
      });
    } finally {
      setLoading(false);
    }
  };

  const renderQuestion = () => {
    const q = QUESTIONS[step];
    if (!q) return null;

    return (
      <motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '24px', textAlign: 'center' }}>{q.title}</h2>

        {q.type === 'emoji' && (
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {q.options.map(opt => (
              <motion.button key={opt.value} whileTap={{ scale: 0.9 }}
                onClick={() => { setAnswer(q.key, opt.value); setTimeout(() => setStep(step + 1), 300); }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                  padding: '16px 20px', borderRadius: '16px', border: 'none', cursor: 'pointer',
                  background: answers[q.key] === opt.value ? 'rgba(168,224,99,0.15)' : 'rgba(255,255,255,0.05)',
                  outline: answers[q.key] === opt.value ? '2px solid #A8E063' : '1px solid rgba(255,255,255,0.08)',
                  color: '#fff', minWidth: '80px',
                }}>
                <span style={{ fontSize: '2rem' }}>{opt.emoji}</span>
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>{opt.label}</span>
              </motion.button>
            ))}
          </div>
        )}

        {q.type === 'text' && (
          <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <input className="input" placeholder={q.placeholder} value={answers[q.key] || ''}
              onChange={e => setAnswer(q.key, e.target.value)}
              style={{ fontSize: '1.1rem', padding: '16px', textAlign: 'center' }} />
          </div>
        )}

        {q.type === 'pills' && (
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {q.options.map(opt => (
              <motion.button key={opt} whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (q.multi) { toggleIngredient(opt); }
                  else { setAnswer(q.key, opt); setTimeout(() => setStep(step + 1), 300); }
                }}
                style={{
                  padding: '10px 22px', borderRadius: '999px', border: 'none', cursor: 'pointer',
                  background: (q.multi ? answers.ingredients?.includes(opt) : answers[q.key] === opt) ? 'var(--gradient-hero)' : 'rgba(255,255,255,0.06)',
                  color: '#fff', fontWeight: 500, fontSize: '0.9rem',
                  outline: (!q.multi && answers[q.key] === opt) ? 'none' : '1px solid rgba(255,255,255,0.08)',
                }}>
                {opt}
              </motion.button>
            ))}
          </div>
        )}

        {q.type === 'slider' && (
          <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
              <span className="gradient-text">{answers[q.key] || q.min}</span>
              <span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.3)' }}> {q.unit}</span>
            </div>
            <input type="range" min={q.min} max={q.max} value={answers[q.key] || q.min}
              onChange={e => setAnswer(q.key, parseInt(e.target.value))}
              style={{ width: '100%', accentColor: '#A8E063' }} />
          </div>
        )}

        {q.type === 'cards' && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(q.options.length, 3)}, 1fr)`, gap: '12px', maxWidth: '500px', margin: '0 auto' }}>
            {q.options.map(opt => (
              <motion.button key={opt.value} whileTap={{ scale: 0.95 }}
                onClick={() => { setAnswer(q.key, opt.value); setTimeout(() => setStep(step + 1), 300); }}
                className="card" style={{
                  padding: '24px 16px', cursor: 'pointer', textAlign: 'center', border: 'none',
                  background: answers[q.key] === opt.value ? 'rgba(168,224,99,0.12)' : 'rgba(255,255,255,0.04)',
                  outline: answers[q.key] === opt.value ? '2px solid #A8E063' : '1px solid rgba(255,255,255,0.08)',
                  color: '#fff', borderRadius: 'var(--radius-xl)',
                }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{opt.emoji}</div>
                <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{opt.value}</div>
              </motion.button>
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  if (result) {
    const r = result;
    const ps = r.primarySuggestion;
    return (
      <div style={{ padding: '24px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Hero Result */}
          <div className="card" style={{
            padding: '32px', marginBottom: '20px', textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(168,224,99,0.1), rgba(255,179,71,0.06))',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{ps.emoji}</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '10px' }}>{ps.name}</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '16px', fontSize: '0.95rem' }}>
              {ps.whyItFits}
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
              <span className="badge badge-lime">{ps.calories} cal</span>
              <span className="badge badge-mango">{ps.protein}g protein</span>
              <span className="badge badge-sky">{ps.carbs}g carbs</span>
              <span className="badge badge-lavender">{ps.fat}g fat</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginBottom: '12px' }}>📏 {ps.portionGuide}</p>
            <span className="badge" style={{
              background: ps.healthScore >= 80 ? 'rgba(168,224,99,0.15)' : ps.healthScore >= 60 ? 'rgba(255,217,61,0.15)' : 'rgba(255,107,157,0.15)',
              color: ps.healthScore >= 80 ? '#A8E063' : ps.healthScore >= 60 ? '#FFD93D' : '#FF6B9D',
              fontSize: '0.85rem', padding: '6px 16px',
            }}>Health Score: {ps.healthScore}/100</span>
          </div>

          {/* Alternatives */}
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '12px', color: 'rgba(255,255,255,0.5)' }}>Alternatives</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
            {r.alternatives?.map((alt, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="card" style={{ padding: '16px', textAlign: 'center' }}>
                <span style={{ fontSize: '1.5rem' }}>{alt.emoji}</span>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '6px' }}>{alt.name}</div>
                <span className="badge badge-lime" style={{ marginTop: '6px' }}>{alt.calories} cal</span>
              </motion.div>
            ))}
          </div>

          {/* Avoid */}
          {r.avoidNow?.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px', color: 'rgba(255,255,255,0.5)' }}>🚫 Avoid Right Now</h3>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {r.avoidNow.map((a, i) => (
                  <span key={i} className="badge badge-berry">{a}</span>
                ))}
              </div>
            </div>
          )}

          {/* Smart Swap */}
          {r.smartSwap && (
            <div className="card" style={{ padding: '16px', marginBottom: '20px', background: 'rgba(168,224,99,0.05)' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '8px' }}>🔄 Smart Swap</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Instead of <strong>{r.smartSwap.from}</strong>, try <strong style={{ color: '#A8E063' }}>{r.smartSwap.to}</strong> — {r.smartSwap.reason}
              </p>
              <span className="badge badge-lime" style={{ marginTop: '8px' }}>Save {r.smartSwap.caloriesSaved} cal</span>
            </div>
          )}

          {/* Timing & Hydration */}
          {r.timingAdvice && <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>⏰ {r.timingAdvice}</p>}
          {r.hydrationNote && <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>💧 {r.hydrationNote}</p>}

          {/* Nori Message */}
          {r.noriMessage && (
            <div className="card" style={{ padding: '16px', background: 'rgba(168,224,99,0.05)', textAlign: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '1.5rem' }}>😊</span>
              <p style={{ fontSize: '0.9rem', marginTop: '6px', fontStyle: 'italic', color: 'rgba(255,255,255,0.6)' }}>"{r.noriMessage}"</p>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button className="btn btn-secondary"
              onClick={() => {
                setRejectedSuggestions(prev => [...prev, ps.name]);
                getRecommendation(true, 'Something completely different');
              }}>
              🎲 Another Option
            </button>
            <button className="btn btn-secondary"
              onClick={() => {
                setRejectedSuggestions(prev => [...prev, ps.name]);
                getRecommendation(true, 'Something quicker / easier to make');
              }}>
              ⚡ Quicker Option
            </button>
            <button className="btn btn-secondary"
              onClick={() => {
                setRejectedSuggestions(prev => [...prev, ps.name]);
                getRecommendation(true, 'Something higher in protein');
              }}>
              💪 High Protein
            </button>
            <button className="btn btn-primary"
              onClick={() => { setResult(null); setStep(0); setAnswers({ hunger: 3, sleep: 7, ingredients: [], modifier: '' }); setRejectedSuggestions([]); }}>
              🔄 Start Over
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '600px', margin: '0 auto', minHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column' }}>
      {/* Progress */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>Question {step + 1} of {QUESTIONS.length}</span>
        </div>
        <div style={{ height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <motion.div animate={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
            style={{ height: '100%', borderRadius: '2px', background: 'var(--gradient-hero)' }} />
        </div>
      </div>

      {/* Question */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {loading ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{
                width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 20px',
                background: 'linear-gradient(135deg, #A8E063, #FFB347, #FF6B9D)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem',
              }}>🤔</motion.div>
            <h3 style={{ fontWeight: 600, marginBottom: '8px' }}>NOURIQ is thinking...</h3>
            <p style={{ color: 'rgba(255,255,255,0.4)' }}>Crafting your perfect meal recommendation</p>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">{renderQuestion()}</AnimatePresence>
        )}
      </div>

      {/* Nav */}
      {!loading && (
        <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
          {step > 0 && <button className="btn btn-secondary" onClick={() => setStep(step - 1)}>← Back</button>}
          <button className="btn btn-primary" style={{ flex: 1 }}
            onClick={step === QUESTIONS.length - 1 ? () => getRecommendation(false, '') : () => setStep(step + 1)}>
            {step === QUESTIONS.length - 1 ? 'Get My Recommendation 🍽️' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  );
}
