// ========================================  
// NOURIQ — Food Swap (AI-Powered)
// Centralized AI service integration
// ========================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { buildSwapContext } from '../utils/aiContextBuilder';
import { callClaude, parseJsonResponse, derivePrimaryGoal } from '../utils/aiService';

const COMMON_FOODS = [
  { name: 'Maggi Noodles', emoji: '🍜', cal: 380 },
  { name: 'Samosa', emoji: '🥟', cal: 320 },
  { name: 'Pizza Slice', emoji: '🍕', cal: 340 },
  { name: 'White Bread', emoji: '🍞', cal: 180 },
  { name: 'Sugary Biscuits', emoji: '🍪', cal: 200 },
  { name: 'Fried Rice', emoji: '🍳', cal: 420 },
  { name: 'Cold Drink', emoji: '🥤', cal: 160 },
  { name: 'Chips Packet', emoji: '🥔', cal: 280 },
  { name: 'Ice Cream', emoji: '🍦', cal: 270 },
  { name: 'Butter Naan', emoji: '🫓', cal: 260 },
  { name: 'Fried Pakora', emoji: '🧆', cal: 300 },
  { name: 'Sugary Juice', emoji: '🧃', cal: 150 },
];

const SMART_SWAPS = {
  'Maggi Noodles': { to: 'Ragi Dosa with Chutney', emoji: '🥞', cal: 210, protein: 12, reason: 'More protein, complex carbs, iron-rich ragi', savings: 170 },
  'Samosa': { to: 'Baked Dhokla Bites', emoji: '🟡', cal: 150, protein: 8, reason: 'Steamed, not fried, fermented goodness', savings: 170 },
  'Pizza Slice': { to: 'Stuffed Multigrain Paratha', emoji: '🫓', cal: 240, protein: 10, reason: 'Whole grain, homemade, customizable fillings', savings: 100 },
  'White Bread': { to: 'Multigrain Bread or Ragi Roti', emoji: '🌾', cal: 120, protein: 6, reason: 'Complex carbs, more fiber, sustains energy', savings: 60 },
  'Sugary Biscuits': { to: 'Sattu + Dates Energy Balls', emoji: '🟤', cal: 120, protein: 8, reason: 'Natural sweetener, high protein, satisfying', savings: 80 },
  'Fried Rice': { to: 'Vegetable Quinoa Pulao', emoji: '🥘', cal: 280, protein: 10, reason: 'Complete protein, less oil, more nutrients', savings: 140 },
  'Cold Drink': { to: 'Coconut Water or Chaas', emoji: '🥥', cal: 45, protein: 1, reason: 'Natural electrolytes, probiotics, zero sugar', savings: 115 },
  'Chips Packet': { to: 'Roasted Makhana Mix', emoji: '🌰', cal: 150, protein: 6, reason: 'Light, crunchy, anti-inflammatory', savings: 130 },
  'Ice Cream': { to: 'Frozen Banana Smoothie', emoji: '🍌', cal: 120, protein: 4, reason: 'Naturally sweet, creamy, potassium-rich', savings: 150 },
  'Butter Naan': { to: 'Bajra Roti with Ghee', emoji: '🫓', cal: 180, protein: 6, reason: 'Gluten-free, iron-rich, traditional', savings: 80 },
  'Fried Pakora': { to: 'Air-Fried Paneer Tikka', emoji: '🧀', cal: 160, protein: 14, reason: 'High protein, no deep frying, spiced', savings: 140 },
  'Sugary Juice': { to: 'Fresh Fruit Infused Water', emoji: '🍋', cal: 20, protein: 0, reason: 'Zero added sugar, hydrating, refreshing', savings: 130 },
};

export default function FoodSwap() {
  const { selectedProfile } = useNouriq();
  const [selectedFood, setSelectedFood] = useState(null);
  const [customFood, setCustomFood] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const profile = selectedProfile || { name: 'User', goals: [], diet: 'Vegetarian', conditions: [] };
  const goal = derivePrimaryGoal(profile);

  const getSwap = async (foodName) => {
    setSelectedFood(foodName);
    setLoading(true);
    setResult(null);

    // Use fallback if we have it
    if (SMART_SWAPS[foodName]) {
      const swap = SMART_SWAPS[foodName];
      const original = COMMON_FOODS.find(f => f.name === foodName);
      setResult({
        original: { name: foodName, calories: original?.cal || 300, protein: 4, healthScore: 35 },
        swap: { name: swap.to, emoji: swap.emoji, calories: swap.cal, protein: swap.protein, healthScore: 85, whyBetter: swap.reason },
        caloriesSaved: swap.savings,
        nutrientGain: `+${swap.protein - 4}g protein, better micronutrients`,
        weeklyImpact: `${swap.savings * 7} calories saved weekly ≈ ${Math.round(swap.savings * 30 / 7700 * 10) / 10}kg/month`,
        goalRelevance: goal === 'weight_loss' ? `This swap supports your weight loss by reducing ${swap.savings} calories per serving with zero sacrifice on taste.` : goal === 'weight_gain' ? `Even while gaining weight, quality matters. This swap gives you better nutrition per calorie.` : `This swap upgrades your nutrition with more vitamins, minerals, and fiber.`,
      });
      setLoading(false);
      return;
    }

    // AI swap for custom foods
    const { systemPrompt, userContext } = buildSwapContext({ profile, foodName });
    try {
      const response = await callClaude({ systemPrompt, messages: [{ role: 'user', content: userContext }], maxTokens: 800 });
      const parsed = parseJsonResponse(response);
      if (parsed?.swap) { setResult(parsed); } else throw new Error('Bad format');
    } catch {
      setResult({
        original: { name: foodName, calories: 300, protein: 5, healthScore: 40 },
        swap: { name: 'Poha with Veggies', emoji: '🍛', calories: 220, protein: 8, healthScore: 82, whyBetter: 'Lower calories, more fiber, light on stomach' },
        caloriesSaved: 80, nutrientGain: '+3g protein, more fiber',
        weeklyImpact: '560 calories saved weekly',
        goalRelevance: 'Works for your health goals with cleaner nutrition.',
      });
    } finally { setLoading(false); }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '700px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '4px' }}>Food Swap 🔄</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '24px', fontSize: '0.9rem' }}>Swap unhealthy favorites for smart alternatives</p>
      </motion.div>

      {/* Custom input */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
        <input className="input" placeholder="Enter any food item..." value={customFood} onChange={e => setCustomFood(e.target.value)} onKeyDown={e => e.key === 'Enter' && customFood.trim() && getSwap(customFood.trim())} />
        <button className="btn btn-primary" onClick={() => customFood.trim() && getSwap(customFood.trim())} disabled={!customFood.trim() || loading}>Swap</button>
      </div>

      {/* Common foods grid */}
      {!result && !loading && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginBottom: '12px' }}>Or pick a common food:</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
            {COMMON_FOODS.map(food => (
              <motion.button key={food.name} whileTap={{ scale: 0.95 }} onClick={() => getSwap(food.name)} className="card" style={{ padding: '16px', cursor: 'pointer', textAlign: 'center', border: 'none', color: '#fff', background: selectedFood === food.name ? 'rgba(255,107,157,0.12)' : 'rgba(255,255,255,0.04)', outline: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{food.emoji}</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>{food.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>{food.cal} cal</div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Loading */}
      {loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '60px 0' }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} style={{ width: '60px', height: '60px', borderRadius: '50%', margin: '0 auto 16px', background: 'linear-gradient(135deg, #A8E063, #FFB347)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>🔄</motion.div>
          <p style={{ fontWeight: 600 }}>Finding the perfect swap...</p>
        </motion.div>
      )}

      {/* Result */}
      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '16px', alignItems: 'center', marginBottom: '20px' }}>
            {/* Original */}
            <div className="card" style={{ padding: '20px', textAlign: 'center', background: 'rgba(255,107,157,0.06)' }}>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600, letterSpacing: '1px', marginBottom: '8px' }}>BEFORE</div>
              <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>❌</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '6px' }}>{result.original?.name}</div>
              <span className="badge badge-berry">{result.original?.calories} cal</span>
              <div style={{ marginTop: '6px', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>Score: {result.original?.healthScore}/100</div>
            </div>
            {/* Arrow */}
            <motion.div animate={{ x: [0, 8, 0] }} transition={{ duration: 1, repeat: Infinity }} style={{ fontSize: '2rem', color: '#A8E063' }}>→</motion.div>
            {/* Swap */}
            <div className="card" style={{ padding: '20px', textAlign: 'center', background: 'rgba(168,224,99,0.08)', border: '1px solid rgba(168,224,99,0.15)' }}>
              <div style={{ fontSize: '0.7rem', color: '#A8E063', fontWeight: 600, letterSpacing: '1px', marginBottom: '8px' }}>AFTER</div>
              <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{result.swap?.emoji || '✅'}</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '6px' }}>{result.swap?.name}</div>
              <span className="badge badge-lime">{result.swap?.calories} cal</span>
              <div style={{ marginTop: '6px', fontSize: '0.75rem', color: '#A8E063' }}>Score: {result.swap?.healthScore}/100</div>
            </div>
          </div>
          <div className="card" style={{ padding: '16px', marginBottom: '12px' }}>
            <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '6px' }}>💡 Why this is better:</p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{result.swap?.whyBetter}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
            <div className="card" style={{ padding: '14px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#A8E063' }}>-{result.caloriesSaved}</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>cal saved</div>
            </div>
            <div className="card" style={{ padding: '14px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{result.nutrientGain}</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>nutrition boost</div>
            </div>
          </div>
          {result.weeklyImpact && <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>📊 {result.weeklyImpact}</p>}
          {result.goalRelevance && <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '20px' }}>🎯 {result.goalRelevance}</p>}
          <button className="btn btn-secondary" style={{ width: '100%' }} onClick={() => { setResult(null); setSelectedFood(null); setCustomFood(''); }}>← Try Another Swap</button>
        </motion.div>
      )}
    </div>
  );
}
