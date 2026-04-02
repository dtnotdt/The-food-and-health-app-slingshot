// ========================================
// NOURIQ — Eat Now (AI Recommendation)
// Diversity-fixed, centralized AI service
// ========================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { buildEatNowContext } from '../utils/aiContextBuilder';
import { callClaude, parseJsonResponse, derivePrimaryGoal } from '../utils/aiService';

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

// Large diverse fallback pool — NO repetitive masala oats/banana
const FALLBACK_POOL = [
  { name: 'Ragi Dosa with Coconut Chutney', emoji: '🥞', cal: 280, protein: 10, carbs: 40, fat: 8, score: 88 },
  { name: 'Moong Dal Cheela with Mint Dip', emoji: '🫓', cal: 220, protein: 14, carbs: 28, fat: 6, score: 90 },
  { name: 'Paneer Tikka Wrap', emoji: '🌯', cal: 340, protein: 18, carbs: 35, fat: 12, score: 82 },
  { name: 'Vegetable Upma with Cashews', emoji: '🍚', cal: 260, protein: 8, carbs: 42, fat: 7, score: 78 },
  { name: 'Sprouts Chaat Bowl', emoji: '🥗', cal: 180, protein: 12, carbs: 24, fat: 4, score: 92 },
  { name: 'Poha with Lemon & Peanuts', emoji: '🍛', cal: 240, protein: 7, carbs: 38, fat: 8, score: 80 },
  { name: 'Overnight Chia Seed Pudding', emoji: '🥣', cal: 290, protein: 10, carbs: 32, fat: 14, score: 88 },
  { name: 'Besan Chilla with Veggies', emoji: '🫓', cal: 230, protein: 12, carbs: 26, fat: 8, score: 85 },
  { name: 'Millet Khichdi with Ghee', emoji: '🍲', cal: 310, protein: 10, carbs: 48, fat: 8, score: 84 },
  { name: 'Quinoa Pulao with Mixed Veggies', emoji: '🥘', cal: 320, protein: 12, carbs: 44, fat: 10, score: 86 },
  { name: 'Dhokla with Green Chutney', emoji: '🟡', cal: 200, protein: 8, carbs: 30, fat: 5, score: 82 },
  { name: 'Sweet Potato Bowl with Curd', emoji: '🍠', cal: 270, protein: 6, carbs: 46, fat: 4, score: 80 },
  { name: 'Stuffed Paratha with Raita', emoji: '🫓', cal: 380, protein: 10, carbs: 48, fat: 14, score: 72 },
  { name: 'Palak Paneer with Bajra Roti', emoji: '🥬', cal: 350, protein: 16, carbs: 30, fat: 18, score: 84 },
  { name: 'Rajma Chawal with Salad', emoji: '🫘', cal: 420, protein: 16, carbs: 62, fat: 10, score: 78 },
  { name: 'Idli with Sambar & Chutney', emoji: '⚪', cal: 250, protein: 8, carbs: 44, fat: 4, score: 86 },
  { name: 'Greek Yogurt & Berry Bowl', emoji: '🫐', cal: 200, protein: 14, carbs: 22, fat: 6, score: 90 },
  { name: 'Sattu Drink with Lemon', emoji: '🥛', cal: 180, protein: 12, carbs: 28, fat: 4, score: 88 },
  { name: 'Egg Bhurji on Multigrain Toast', emoji: '🍳', cal: 300, protein: 18, carbs: 28, fat: 12, score: 84 },
  { name: 'Makhana Trail Mix Bowl', emoji: '🌰', cal: 220, protein: 8, carbs: 26, fat: 10, score: 86 },
];

function getRandomFallback(rejected = []) {
  const available = FALLBACK_POOL.filter(f => !rejected.includes(f.name));
  const pick = available[Math.floor(Math.random() * available.length)] || FALLBACK_POOL[0];
  const alt1 = FALLBACK_POOL.filter(f => f.name !== pick.name)[Math.floor(Math.random() * (FALLBACK_POOL.length - 1))];
  const alt2 = FALLBACK_POOL.filter(f => f.name !== pick.name && f.name !== alt1?.name)[Math.floor(Math.random() * (FALLBACK_POOL.length - 2))];
  return {
    primarySuggestion: { name: pick.name, emoji: pick.emoji, whyItFits: `This is a nutritious, balanced option perfect for your current mood and time of day. Rich in essential nutrients and easy to prepare.`, calories: pick.cal, protein: pick.protein, carbs: pick.carbs, fat: pick.fat, portionGuide: '1 serving (~200g)', healthScore: pick.score },
    alternatives: [alt1, alt2].filter(Boolean).map(a => ({ name: a.name, emoji: a.emoji, calories: a.cal, whyForYou: 'Great alternative with balanced nutrition' })),
    avoidNow: ['Fried snacks', 'Sugary drinks', 'Heavy cream-based dishes'],
    smartSwap: { from: 'Maggi noodles', to: pick.name, reason: 'Better nutrition profile, more protein', caloriesSaved: 80 },
    hydrationNote: 'Drink a glass of warm water before eating for better digestion.',
    timingAdvice: 'Best eaten within the next 30 minutes.',
    diseaseNote: '', noriMessage: 'Every healthy choice counts! 🌱✨',
  };
}

export default function EatNow() {
  const { selectedProfile, todayLog, getWeeklyStats } = useNouriq();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ hunger: 3, sleep: 7, ingredients: [], modifier: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [rejectedSuggestions, setRejectedSuggestions] = useState([]);

  const profile = selectedProfile || { name: 'User', goals: ['Better Energy'], diet: 'Vegetarian', conditions: [], allergies: [] };

  const setAnswer = (key, val) => setAnswers(prev => ({ ...prev, [key]: val }));
  const toggleIngredient = (val) => setAnswers(prev => ({ ...prev, ingredients: prev.ingredients.includes(val) ? prev.ingredients.filter(v => v !== val) : [...prev.ingredients, val] }));

  const getRecommendation = async (isAlt = false, modifier = '') => {
    setLoading(true);
    if (isAlt && modifier) setAnswer('modifier', modifier);
    const { systemPrompt, userContext } = buildEatNowContext({ profile, answers: { ...answers, modifier: isAlt ? modifier : '' }, rejectedSuggestions, weeklyStats: getWeeklyStats(), todayLog, isAlternativeRequest: isAlt });

    try {
      const text = await callClaude({ systemPrompt, messages: [{ role: 'user', content: userContext }], maxTokens: 1200 });
      const parsed = parseJsonResponse(text);
      if (parsed?.primarySuggestion) { setResult(parsed); } else throw new Error('Bad format');
    } catch {
      setResult(getRandomFallback(rejectedSuggestions));
    } finally { setLoading(false); }
  };

  const renderQuestion = () => {
    const q = QUESTIONS[step];
    if (!q) return null;
    return (
      <motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '24px', textAlign: 'center' }}>{q.title}</h2>
        {q.type === 'emoji' && (<div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>{q.options.map(opt => (<motion.button key={opt.value} whileTap={{ scale: 0.9 }} onClick={() => { setAnswer(q.key, opt.value); setTimeout(() => setStep(step + 1), 300); }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', padding: '16px 20px', borderRadius: '16px', border: 'none', cursor: 'pointer', background: answers[q.key] === opt.value ? 'rgba(168,224,99,0.15)' : 'rgba(255,255,255,0.05)', outline: answers[q.key] === opt.value ? '2px solid #A8E063' : '1px solid rgba(255,255,255,0.08)', color: '#fff', minWidth: '80px' }}><span style={{ fontSize: '2rem' }}>{opt.emoji}</span><span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>{opt.label}</span></motion.button>))}</div>)}
        {q.type === 'text' && (<div style={{ maxWidth: '400px', margin: '0 auto' }}><input className="input" placeholder={q.placeholder} value={answers[q.key] || ''} onChange={e => setAnswer(q.key, e.target.value)} style={{ fontSize: '1.1rem', padding: '16px', textAlign: 'center' }} /></div>)}
        {q.type === 'pills' && (<div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>{q.options.map(opt => (<motion.button key={opt} whileTap={{ scale: 0.95 }} onClick={() => { if (q.multi) toggleIngredient(opt); else { setAnswer(q.key, opt); setTimeout(() => setStep(step + 1), 300); } }} style={{ padding: '10px 22px', borderRadius: '999px', border: 'none', cursor: 'pointer', background: (q.multi ? answers.ingredients?.includes(opt) : answers[q.key] === opt) ? 'var(--gradient-hero)' : 'rgba(255,255,255,0.06)', color: '#fff', fontWeight: 500, fontSize: '0.9rem', outline: (!q.multi && answers[q.key] === opt) ? 'none' : '1px solid rgba(255,255,255,0.08)' }}>{opt}</motion.button>))}</div>)}
        {q.type === 'slider' && (<div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}><div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}><span className="gradient-text">{answers[q.key] || q.min}</span><span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.3)' }}> {q.unit}</span></div><input type="range" min={q.min} max={q.max} value={answers[q.key] || q.min} onChange={e => setAnswer(q.key, parseInt(e.target.value))} style={{ width: '100%', accentColor: '#A8E063' }} /></div>)}
        {q.type === 'cards' && (<div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(q.options.length, 3)}, 1fr)`, gap: '12px', maxWidth: '500px', margin: '0 auto' }}>{q.options.map(opt => (<motion.button key={opt.value} whileTap={{ scale: 0.95 }} onClick={() => { setAnswer(q.key, opt.value); setTimeout(() => setStep(step + 1), 300); }} className="card" style={{ padding: '24px 16px', cursor: 'pointer', textAlign: 'center', border: 'none', background: answers[q.key] === opt.value ? 'rgba(168,224,99,0.12)' : 'rgba(255,255,255,0.04)', outline: answers[q.key] === opt.value ? '2px solid #A8E063' : '1px solid rgba(255,255,255,0.08)', color: '#fff', borderRadius: 'var(--radius-xl)' }}><div style={{ fontSize: '2rem', marginBottom: '8px' }}>{opt.emoji}</div><div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{opt.value}</div></motion.button>))}</div>)}
      </motion.div>
    );
  };

  if (result) {
    const r = result; const ps = r.primarySuggestion;
    return (
      <div style={{ padding: '24px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="card" style={{ padding: '32px', marginBottom: '20px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(168,224,99,0.1), rgba(255,179,71,0.06))' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{ps.emoji}</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '10px' }}>{ps.name}</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '16px', fontSize: '0.95rem' }}>{ps.whyItFits}</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
              <span className="badge badge-lime">{ps.calories} cal</span>
              <span className="badge badge-mango">{ps.protein}g protein</span>
              <span className="badge badge-sky">{ps.carbs}g carbs</span>
              <span className="badge badge-lavender">{ps.fat}g fat</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginBottom: '12px' }}>📏 {ps.portionGuide}</p>
            <span className="badge" style={{ background: ps.healthScore >= 80 ? 'rgba(168,224,99,0.15)' : 'rgba(255,217,61,0.15)', color: ps.healthScore >= 80 ? '#A8E063' : '#FFD93D', fontSize: '0.85rem', padding: '6px 16px' }}>Health Score: {ps.healthScore}/100</span>
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '12px', color: 'rgba(255,255,255,0.5)' }}>Alternatives</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
            {r.alternatives?.map((alt, i) => (<motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="card" style={{ padding: '16px', textAlign: 'center' }}><span style={{ fontSize: '1.5rem' }}>{alt.emoji}</span><div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '6px' }}>{alt.name}</div><span className="badge badge-lime" style={{ marginTop: '6px' }}>{alt.calories} cal</span>{alt.whyForYou && <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>{alt.whyForYou}</p>}</motion.div>))}
          </div>
          {r.avoidNow?.length > 0 && (<div style={{ marginBottom: '20px' }}><h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px', color: 'rgba(255,255,255,0.5)' }}>🚫 Avoid Right Now</h3><div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>{r.avoidNow.map((a, i) => (<span key={i} className="badge badge-berry">{a}</span>))}</div></div>)}
          {r.smartSwap && (<div className="card" style={{ padding: '16px', marginBottom: '20px', background: 'rgba(168,224,99,0.05)' }}><h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '8px' }}>🔄 Smart Swap</h3><p style={{ fontSize: '0.9rem' }}>Instead of <strong>{r.smartSwap.from}</strong>, try <strong style={{ color: '#A8E063' }}>{r.smartSwap.to}</strong> — {r.smartSwap.reason}</p><span className="badge badge-lime" style={{ marginTop: '8px' }}>Save {r.smartSwap.caloriesSaved} cal</span></div>)}
          {r.timingAdvice && <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>⏰ {r.timingAdvice}</p>}
          {r.hydrationNote && <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>💧 {r.hydrationNote}</p>}
          {r.noriMessage && (<div className="card" style={{ padding: '16px', background: 'rgba(168,224,99,0.05)', textAlign: 'center', marginBottom: '20px' }}><span style={{ fontSize: '1.5rem' }}>😊</span><p style={{ fontSize: '0.9rem', marginTop: '6px', fontStyle: 'italic', color: 'rgba(255,255,255,0.6)' }}>"{r.noriMessage}"</p></div>)}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button className="btn btn-secondary" onClick={() => { setRejectedSuggestions(prev => [...prev, ps.name]); getRecommendation(true, 'Something completely different'); }}>🎲 Another Option</button>
            <button className="btn btn-secondary" onClick={() => { setRejectedSuggestions(prev => [...prev, ps.name]); getRecommendation(true, 'Something quicker'); }}>⚡ Quicker Option</button>
            <button className="btn btn-secondary" onClick={() => { setRejectedSuggestions(prev => [...prev, ps.name]); getRecommendation(true, 'Something higher in protein'); }}>💪 High Protein</button>
            <button className="btn btn-primary" onClick={() => { setResult(null); setStep(0); setAnswers({ hunger: 3, sleep: 7, ingredients: [], modifier: '' }); setRejectedSuggestions([]); }}>🔄 Start Over</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', maxWidth: '600px', margin: '0 auto', minHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}><span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>Question {step + 1} of {QUESTIONS.length}</span></div>
        <div style={{ height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}><motion.div animate={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} style={{ height: '100%', borderRadius: '2px', background: 'var(--gradient-hero)' }} /></div>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {loading ? (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}><motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} style={{ width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 20px', background: 'linear-gradient(135deg, #A8E063, #FFB347, #FF6B9D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🤔</motion.div><h3 style={{ fontWeight: 600, marginBottom: '8px' }}>NOURIQ is thinking...</h3><p style={{ color: 'rgba(255,255,255,0.4)' }}>Crafting your perfect meal recommendation</p></motion.div>) : (<AnimatePresence mode="wait">{renderQuestion()}</AnimatePresence>)}
      </div>
      {!loading && (<div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
        {step > 0 && <button className="btn btn-secondary" onClick={() => setStep(step - 1)}>← Back</button>}
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={step === QUESTIONS.length - 1 ? () => getRecommendation(false, '') : () => setStep(step + 1)}>{step === QUESTIONS.length - 1 ? 'Get My Recommendation 🍽️' : 'Next →'}</button>
      </div>)}
    </div>
  );
}
