// ========================================
// NOURIQ — 30-Day Personalized Plan
// AI-generated, goal-specific, week-by-week
// ========================================

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { callClaude, parseJsonResponse, derivePrimaryGoal, getDailyCalorieTarget, getDailyProteinTarget } from '../utils/aiService';
import { buildPlanContext } from '../utils/aiContextBuilder';

const GOAL_CONFIG = {
  weight_loss: { icon: '🔥', label: 'Weight Loss', color: '#FF6B9D', gradient: 'linear-gradient(135deg, rgba(255,107,157,0.12), rgba(255,179,71,0.06))' },
  weight_gain: { icon: '💪', label: 'Weight Gain', color: '#FFB347', gradient: 'linear-gradient(135deg, rgba(255,179,71,0.12), rgba(255,217,61,0.06))' },
  eat_nutritional: { icon: '🌿', label: 'Nutritional', color: '#A8E063', gradient: 'linear-gradient(135deg, rgba(168,224,99,0.12), rgba(116,185,255,0.06))' },
};

// Intelligent fallback plan generator
function generateFallbackPlan(profile) {
  const goal = derivePrimaryGoal(profile);
  const cal = getDailyCalorieTarget(profile);
  const prot = getDailyProteinTarget(profile);
  const isVeg = ['Vegetarian', 'Vegan', 'Jain', 'Satvik'].includes(profile.diet);

  const vegMeals = {
    breakfasts: [
      ['Ragi Dosa + Coconut Chutney', 'Oats Smoothie Bowl with Seeds', 'Besan Chilla with Mint Chutney'],
      ['Moong Dal Cheela + Avocado', 'Overnight Chia Pudding', 'Poha with Lemon & Peanuts'],
      ['Millet Porridge with Dates', 'Vegetable Uttapam + Sambar', 'Sprouts Salad Wrap'],
      ['Peanut Butter Banana Toast', 'Rava Idli + Chutney', 'Sabudana Khichdi (light)'],
    ],
    lunches: [
      ['Dal Tadka + Brown Rice + Salad', 'Rajma Curry + Multigrain Roti', 'Vegetable Quinoa Pulao'],
      ['Palak Paneer + Bajra Roti', 'Chole + Whole Wheat Roti', 'Mixed Vegetable Khichdi'],
      ['Baingan Bharta + Jowar Roti', 'Tofu Stir Fry Bowl + Rice', 'Sambar Rice + Papad'],
      ['Stuffed Capsicum + Roti', 'Lemon Rice + Rasam + Curd', 'Mushroom Masala + Quinoa'],
    ],
    dinners: [
      ['Moong Dal Soup + Toast', 'Grilled Paneer Salad Bowl', 'Light Vegetable Khichdi'],
      ['Palak Soup + Paneer Tikka', 'Roti + Lauki Sabzi', 'Clear Soup + Stir Fried Veggies'],
      ['Dosa + Sambar (light)', 'Chapati + Bhindi Fry', 'Quinoa Salad Bowl'],
      ['Tomato Soup + Grilled Sandwich', 'Bajra Roti + Methi Dal', 'Millet Pulao + Raita'],
    ],
    snacks: [
      ['Roasted Makhana + Green Tea', 'Mixed Seeds Trail Mix', 'Hummus + Cucumber Sticks'],
      ['Protein Ladoo (dates+nuts)', 'Greek Yogurt + Berries', 'Sprouts Chaat'],
      ['Peanut Butter Rice Cakes', 'Roasted Chana', 'Buttermilk + Fruits'],
      ['Energy Balls (oats+cocoa)', 'Sattu Drink', 'Fox Nuts Trail Mix'],
    ],
  };

  const nonVegMeals = {
    breakfasts: [
      ['Egg Bhurji + Toast', 'Protein Smoothie + Oats', 'Boiled Eggs + Avocado Toast'],
      ['Omelette Wrap + Veggies', 'Overnight Oats + Protein Powder', 'Egg Dosa + Chutney'],
      ['Akuri on Multigrain Toast', 'Chicken Breast Salad Wrap', 'Masala Egg Sandwich'],
      ['Protein Pancakes + Honey', 'Turkey + Cheese Roll-up', 'Egg Fried Rice (light)'],
    ],
    lunches: [
      ['Chicken Curry + Brown Rice', 'Fish Tikka + Roti + Salad', 'Egg Biryani + Raita'],
      ['Grilled Chicken Bowl + Quinoa', 'Mutton Soup + Roti', 'Tandoori Fish + Veggies'],
      ['Chicken Stir Fry + Rice', 'Prawn Curry + Millet Roti', 'Turkey Wrap + Salad'],
      ['Dal + Chicken Tikka + Roti', 'Fish Curry + Brown Rice', 'Egg Curry + Quinoa'],
    ],
    dinners: [
      ['Grilled Fish + Steamed Veggies', 'Chicken Soup + Light Roti', 'Egg Drop Soup + Toast'],
      ['Tandoori Chicken + Salad', 'Fish Stew + Brown Rice', 'Chicken Salad Bowl'],
      ['Baked Fish + Quinoa', 'Light Chicken Curry + Roti', 'Turkey Meatballs + Veggies'],
      ['Chicken Clear Soup + Toast', 'Grilled Prawns + Rice', 'Egg Bhurji + Chapati'],
    ],
    snacks: [
      ['Boiled Egg Whites + Pepper', 'Chicken Jerky + Nuts', 'Protein Shake'],
      ['Tuna Cucumber Bites', 'Mixed Nuts + Dark Chocolate', 'Greek Yogurt + Granola'],
      ['Hard Boiled Eggs', 'Protein Bar (homemade)', 'Cottage Cheese + Fruit'],
      ['Smoked Salmon Roll-ups', 'Trail Mix + Seeds', 'Buttermilk + Sprouts'],
    ],
  };

  const meals = isVeg ? vegMeals : nonVegMeals;

  const weekThemes = goal === 'weight_loss'
    ? ['Foundation: Clean Eating Reset', 'Acceleration: Deficit Mastery', 'Strength: High Protein Focus', 'Transformation: Peak Performance']
    : goal === 'weight_gain'
    ? ['Foundation: Surplus Building', 'Growth: Calorie Loading', 'Power: Muscle Fuel Focus', 'Peak: Maximum Growth']
    : ['Balance: Nutrient Discovery', 'Variety: Micronutrient Boost', 'Consistency: Gut Health Focus', 'Mastery: Sustainable Habits'];

  const workoutPlans = goal === 'weight_loss'
    ? [
        { description: 'Light cardio + stretching', schedule: '3 days/week', exercises: ['30-min brisk walking', '15-min yoga flow', '10-min core work'], youtubeLinks: [{ title: 'Fat Burn Walking Workout', url: 'https://www.youtube.com/watch?v=gC_L9qAHVJ8' }, { title: 'Beginner Yoga for Weight Loss', url: 'https://www.youtube.com/watch?v=j7rKKpwdXNE' }] },
        { description: 'HIIT + strength basics', schedule: '4 days/week', exercises: ['20-min HIIT', 'Bodyweight squats 3×15', 'Plank holds 3×30s'], youtubeLinks: [{ title: '20 Min HIIT Workout', url: 'https://www.youtube.com/watch?v=ml6cT4AZdqI' }, { title: 'Full Body Strength', url: 'https://www.youtube.com/watch?v=UItWltVZZmE' }] },
        { description: 'Strength training + cardio', schedule: '4 days/week', exercises: ['Upper body strength', 'Lower body strength', '20-min cycling/running'], youtubeLinks: [{ title: 'Upper Body Dumbbell Workout', url: 'https://www.youtube.com/watch?v=6Kxkrxg4bBo' }, { title: 'Lower Body Burner', url: 'https://www.youtube.com/watch?v=6Kxkrxg4bBo' }] },
        { description: 'Advanced HIIT + resistance', schedule: '5 days/week', exercises: ['30-min HIIT', 'Full body resistance', 'Active recovery yoga'], youtubeLinks: [{ title: 'Advanced HIIT Fat Burn', url: 'https://www.youtube.com/watch?v=ml6cT4AZdqI' }, { title: 'Recovery Yoga Flow', url: 'https://www.youtube.com/watch?v=j7rKKpwdXNE' }] },
      ]
    : [
        { description: 'Bodyweight basics', schedule: '3 days/week', exercises: ['Push-ups 3×10', 'Squats 3×12', 'Plank 3×20s'], youtubeLinks: [{ title: 'Beginner Full Body Workout', url: 'https://www.youtube.com/watch?v=UItWltVZZmE' }, { title: 'Bodyweight Strength', url: 'https://www.youtube.com/watch?v=6Kxkrxg4bBo' }] },
        { description: 'Progressive strength', schedule: '4 days/week', exercises: ['Dumbbell exercises', 'Core strengthening', 'Flexibility work'], youtubeLinks: [{ title: 'Dumbbell Full Body', url: 'https://www.youtube.com/watch?v=6Kxkrxg4bBo' }, { title: 'Core Workout', url: 'https://www.youtube.com/watch?v=ml6cT4AZdqI' }] },
        { description: 'Split training', schedule: '4 days/week', exercises: ['Upper body day', 'Lower body day', 'Cardio + abs'], youtubeLinks: [{ title: 'Push Pull Legs', url: 'https://www.youtube.com/watch?v=6Kxkrxg4bBo' }, { title: 'Leg Day Workout', url: 'https://www.youtube.com/watch?v=UItWltVZZmE' }] },
        { description: 'Advanced resistance', schedule: '5 days/week', exercises: ['Heavy compound lifts', 'Isolation exercises', 'Active recovery'], youtubeLinks: [{ title: 'Advanced Strength Training', url: 'https://www.youtube.com/watch?v=6Kxkrxg4bBo' }, { title: 'Flexibility & Recovery', url: 'https://www.youtube.com/watch?v=j7rKKpwdXNE' }] },
      ];

  const habitChallenges = [
    'Drink 2.5L water daily and track every meal',
    'No processed food this week + 7 hours sleep minimum',
    'Try 3 new healthy recipes + walk 8000 steps daily',
    'Meal prep for the whole week + practice mindful eating',
  ];

  const weeklyTips = goal === 'weight_loss'
    ? ['Eat your largest meal at lunch, not dinner. This helps your body burn more efficiently.',
       'Add a tablespoon of chia seeds to water before meals — it expands and helps you feel full faster.',
       'Replace one grain meal per day with a high-protein option to accelerate fat loss.',
       'Practice the 80/20 rule: eat until 80% full. Your brain needs 20 minutes to register satiety.']
    : goal === 'weight_gain'
    ? ['Add healthy fats to every meal — ghee, nuts, avocado. Small additions, big calorie boosts.',
       'Eat 5-6 smaller meals instead of 3 big ones. Your body absorbs nutrients better this way.',
       'Post-workout protein within 30 minutes is crucial for muscle repair and growth.',
       'Blend a mass gainer shake: banana + oats + peanut butter + milk = 500+ calories easily.']
    : ['Eat the rainbow — aim for 5 different colored vegetables daily for complete nutrition.',
       'Fermented foods (curd, kimchi, idli) improve gut health and nutrient absorption.',
       'Swap refined oils with cold-pressed mustard/coconut oil for better heart health.',
       'Practice "hara hachi bu" — stop eating at 80% fullness for optimal digestion.'];

  return {
    planTitle: `${profile.name}'s ${GOAL_CONFIG[goal]?.label || 'Wellness'} Plan`,
    goalSummary: goal === 'weight_loss'
      ? `A personalized 4-week plan to help you go from ${profile.weight}kg to ${profile.targetWeight}kg through smart eating and consistent movement.`
      : goal === 'weight_gain'
      ? `A structured 4-week plan to help you build from ${profile.weight}kg towards ${profile.targetWeight}kg with clean, nutrient-dense fuel.`
      : `A balanced 4-week plan to improve your overall nutrition, energy, and wellness with sustainable habits.`,
    dailyTargets: { calories: cal, protein: prot, water: '2.5L', sleep: '7-8 hours' },
    weeks: [0, 1, 2, 3].map(i => ({
      weekNumber: i + 1,
      theme: weekThemes[i],
      focus: weekThemes[i].split(': ')[1],
      meals: {
        breakfasts: meals.breakfasts[i],
        lunches: meals.lunches[i],
        dinners: meals.dinners[i],
        snacks: meals.snacks[i],
      },
      workout: workoutPlans[i],
      habitChallenge: habitChallenges[i],
      weeklyTip: weeklyTips[i],
    })),
  };
}

export default function MyPlan() {
  const { selectedProfile, get30DayPlan, save30DayPlan } = useNouriq();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeWeek, setActiveWeek] = useState(0);
  const [activeTab, setActiveTab] = useState('meals');

  const profile = selectedProfile || { name: 'User', primaryGoal: 'eat_nutritional' };
  const goal = derivePrimaryGoal(profile);
  const config = GOAL_CONFIG[goal] || GOAL_CONFIG.eat_nutritional;

  useEffect(() => {
    const cached = get30DayPlan();
    if (cached) setPlan(cached);
  }, [get30DayPlan]);

  const generatePlan = async () => {
    setLoading(true);
    try {
      const { systemPrompt, userContext } = buildPlanContext({ profile });
      const response = await callClaude({
        systemPrompt,
        messages: [{ role: 'user', content: userContext }],
        maxTokens: 4000,
      });
      const parsed = parseJsonResponse(response);
      if (parsed && parsed.weeks) {
        setPlan(parsed);
        save30DayPlan(parsed);
      } else throw new Error('Invalid plan format');
    } catch {
      const fallback = generateFallbackPlan(profile);
      setPlan(fallback);
      save30DayPlan(fallback);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div animate={{ rotate: 360, scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{ width: '100px', height: '100px', borderRadius: '50%', background: config.gradient, border: `2px solid ${config.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 24px' }}>
          {config.icon}
        </motion.div>
        <h2 style={{ fontWeight: 700, marginBottom: '8px' }}>Generating Your 30-Day Plan...</h2>
        <p style={{ color: 'rgba(255,255,255,0.4)' }}>NOURIQ AI is crafting a personalized plan just for you</p>
        <motion.div animate={{ width: ['0%', '60%', '90%', '95%'] }} transition={{ duration: 8, ease: 'easeInOut' }}
          style={{ height: '4px', borderRadius: '2px', background: config.color, marginTop: '24px', maxWidth: '300px' }} />
      </div>
    );
  }

  if (!plan) {
    return (
      <div style={{ padding: '24px', maxWidth: '700px', margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>My 30-Day Plan 📋</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '32px' }}>AI-generated, personalized to your exact profile</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="card" style={{ padding: '40px', textAlign: 'center', background: config.gradient, border: `1px solid ${config.color}30` }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>{config.icon}</div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px' }}>{config.label} Plan</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '24px', maxWidth: '400px', margin: '0 auto 24px' }}>
            Generate a complete 4-week meal plan with workouts, habit challenges, and daily targets — all personalized from your profile data.
          </p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
            <span className="badge badge-lime">🎯 {getDailyCalorieTarget(profile)} cal/day</span>
            <span className="badge badge-mango">💪 {getDailyProteinTarget(profile)}g protein</span>
            <span className="badge badge-sky">💧 2.5L water</span>
          </div>
          <button className="btn btn-primary btn-lg" onClick={generatePlan}>
            Generate My Plan ✨
          </button>
        </motion.div>
      </div>
    );
  }

  const week = plan.weeks?.[activeWeek];

  return (
    <div style={{ padding: '24px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '8px' }}>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{plan.planTitle || 'My 30-Day Plan'} 📋</h1>
          <button className="btn btn-secondary" style={{ padding: '6px 16px', fontSize: '0.8rem' }} onClick={generatePlan}>
            🔄 Regenerate
          </button>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '20px', fontSize: '0.9rem' }}>{plan.goalSummary}</p>
      </motion.div>

      {/* Daily Targets */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '24px' }}>
        {[
          { icon: '🔥', label: 'Calories', val: `${plan.dailyTargets?.calories || '—'}`, unit: 'kcal', color: '#FF6B9D' },
          { icon: '💪', label: 'Protein', val: `${plan.dailyTargets?.protein || '—'}`, unit: 'g', color: '#FFB347' },
          { icon: '💧', label: 'Water', val: plan.dailyTargets?.water || '2.5L', unit: '', color: '#74B9FF' },
          { icon: '😴', label: 'Sleep', val: plan.dailyTargets?.sleep || '7-8h', unit: '', color: '#A29BFE' },
        ].map((t, i) => (
          <div key={i} className="card" style={{ padding: '14px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{t.icon}</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: t.color }}>{t.val}<span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{t.unit}</span></div>
            <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>{t.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Week Selector */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', overflowX: 'auto' }}>
        {plan.weeks?.map((w, i) => (
          <motion.button key={i} whileTap={{ scale: 0.95 }}
            onClick={() => setActiveWeek(i)}
            style={{
              padding: '12px 20px', borderRadius: '14px', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
              background: activeWeek === i ? config.gradient : 'rgba(255,255,255,0.04)',
              outline: activeWeek === i ? `2px solid ${config.color}60` : '1px solid rgba(255,255,255,0.08)',
              color: '#fff', fontWeight: activeWeek === i ? 700 : 400, fontSize: '0.85rem',
            }}>
            Week {w.weekNumber}
          </motion.button>
        ))}
      </div>

      {/* Week Content */}
      {week && (
        <AnimatePresence mode="wait">
          <motion.div key={activeWeek} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
            {/* Week Header */}
            <div className="card" style={{ padding: '20px', marginBottom: '16px', background: config.gradient, border: `1px solid ${config.color}20` }}>
              <h2 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '4px' }}>
                Week {week.weekNumber}: {week.theme}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Focus: {week.focus}</p>
            </div>

            {/* Tab Switcher */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
              {[
                { key: 'meals', icon: '🍽️', label: 'Meals' },
                { key: 'workout', icon: '🏋️', label: 'Workout' },
                { key: 'habits', icon: '🎯', label: 'Habits' },
              ].map(t => (
                <button key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`btn ${activeTab === t.key ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ flex: 1, padding: '10px', fontSize: '0.8rem' }}>
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            {/* Meals Tab */}
            {activeTab === 'meals' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { key: 'breakfasts', icon: '🍳', label: 'Breakfast Options', color: '#FFD93D' },
                  { key: 'lunches', icon: '🥗', label: 'Lunch Options', color: '#A8E063' },
                  { key: 'dinners', icon: '🍛', label: 'Dinner Options', color: '#A29BFE' },
                  { key: 'snacks', icon: '🍎', label: 'Snack Options', color: '#74B9FF' },
                ].map(cat => (
                  <div key={cat.key} className="card" style={{ padding: '16px' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>{cat.icon}</span> {cat.label}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {week.meals?.[cat.key]?.map((meal, j) => (
                        <div key={j} style={{
                          padding: '10px 14px', borderRadius: '10px',
                          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                          display: 'flex', alignItems: 'center', gap: '10px',
                        }}>
                          <div style={{
                            width: '28px', height: '28px', borderRadius: '8px',
                            background: `${cat.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.8rem', fontWeight: 700, color: cat.color, flexShrink: 0,
                          }}>{j + 1}</div>
                          <span style={{ fontSize: '0.85rem' }}>{meal}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Workout Tab */}
            {activeTab === 'workout' && week.workout && (
              <div className="card" style={{ padding: '20px' }}>
                <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '12px' }}>🏋️ {week.workout.description}</h3>
                <span className="badge badge-mango" style={{ marginBottom: '16px', display: 'inline-block' }}>{week.workout.schedule}</span>
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>Exercises</h4>
                  {week.workout.exercises?.map((ex, i) => (
                    <div key={i} style={{ padding: '8px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', marginBottom: '6px', fontSize: '0.85rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ color: config.color, fontWeight: 700 }}>•</span> {ex}
                    </div>
                  ))}
                </div>
                {week.workout.youtubeLinks?.length > 0 && (
                  <div>
                    <h4 style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px' }}>📺 Video Guides</h4>
                    {week.workout.youtubeLinks.map((link, i) => (
                      <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                        style={{
                          display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '12px 14px', borderRadius: '12px',
                          background: 'rgba(255,0,0,0.06)', border: '1px solid rgba(255,0,0,0.12)',
                          marginBottom: '8px', textDecoration: 'none', color: '#fff',
                          transition: 'all 0.2s',
                        }}>
                        <span style={{ fontSize: '1.5rem' }}>▶️</span>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{link.title}</div>
                          <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)' }}>YouTube</div>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Habits Tab */}
            {activeTab === 'habits' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div className="card" style={{ padding: '20px', background: config.gradient, border: `1px solid ${config.color}20` }}>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '8px' }}>🎯 Weekly Challenge</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{week.habitChallenge}</p>
                </div>
                <div className="card" style={{ padding: '20px' }}>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '8px' }}>💡 Pro Tip</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{week.weeklyTip}</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
