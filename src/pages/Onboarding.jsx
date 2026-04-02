// ========================================
// NOURIQ — Smart Onboarding Flow (8 Steps)
// Now includes Primary Goal Mode selection
// ========================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';

const PROFILE_TYPES = ['Student', 'Working Professional', 'Homemaker', 'Athlete', 'Senior Citizen', 'Teen', 'Pregnant/New Mother', 'Night Shift Worker'];
const GOALS = ['Weight Loss', 'Weight Gain', 'Muscle Gain', 'Better Digestion', 'Better Skin', 'Better Energy', 'Improve Sleep', 'Increase Protein', 'Reduce Sugar', 'Reduce Junk Food', 'Hormonal Balance', 'Better Focus', 'Improve Immunity', 'Reduce Bloating'];
const DIETS = ['Vegetarian', 'Vegan', 'Jain', 'Eggetarian', 'Non-Veg', 'Satvik', 'Halal'];
const ALLERGIES = ['Peanut', 'Dairy', 'Soy', 'Gluten', 'Eggs', 'Seafood', 'Nuts'];

const CONDITIONS = {
  'METABOLIC': ['Diabetes T1', 'Diabetes T2', 'Prediabetes', 'Obesity', 'Insulin Resistance'],
  'HORMONAL': ['PCOS/PCOD', 'Hypothyroidism', 'Hyperthyroidism', 'Menopause'],
  'HEART/BP': ['Hypertension', 'Low BP', 'High Cholesterol'],
  'DIGESTIVE': ['Acidity/GERD', 'IBS', 'Constipation', 'Bloating', 'Lactose Intolerance'],
  'DEFICIENCIES': ['Iron/Anemia', 'Vitamin D', 'Vitamin B12', 'Calcium', 'Protein'],
  'KIDNEY/LIVER': ['Kidney Sensitivity', 'Fatty Liver', 'Uric Acid/Gout'],
  "WOMEN'S": ['PMS', 'Period Fatigue', 'Pregnancy Support', 'Postpartum Recovery'],
  'FITNESS': ['Gym Bulking', 'Cutting/Shredding', 'Athletic Performance', 'Hostel Survival Mode'],
};

const MEAL_ENVS = ['Home', 'Hostel/Mess', 'Office', 'Travel-heavy', 'Outside Food'];
const BUDGETS = ['Low Budget', 'Moderate', 'Flexible'];
const ACTIVITIES = ['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active'];

const PRIMARY_GOALS = [
  {
    value: 'weight_loss',
    icon: '🔥',
    title: 'Lose Weight',
    subtitle: 'Smart calorie deficit',
    desc: 'AI-powered meal planning with calorie-deficit meals, high protein for satiety, and smart food swaps to help you shed fat sustainably.',
    gradient: 'linear-gradient(135deg, rgba(255,107,157,0.15), rgba(255,179,71,0.08))',
    border: 'rgba(255,107,157,0.3)',
    color: '#FF6B9D',
  },
  {
    value: 'weight_gain',
    icon: '💪',
    title: 'Gain Weight',
    subtitle: 'Clean surplus building',
    desc: 'Nutrient-dense, calorie-surplus meal plans focused on muscle building, healthy weight gain, and strategic post-workout nutrition.',
    gradient: 'linear-gradient(135deg, rgba(255,179,71,0.15), rgba(255,217,61,0.08))',
    border: 'rgba(255,179,71,0.3)',
    color: '#FFB347',
  },
  {
    value: 'eat_nutritional',
    icon: '🌿',
    title: 'Eat Nutritional',
    subtitle: 'Balanced wellness',
    desc: 'Balanced, micronutrient-rich meals for overall wellness — better energy, glowing skin, strong immunity, and sustainable healthy eating habits.',
    gradient: 'linear-gradient(135deg, rgba(168,224,99,0.15), rgba(116,185,255,0.08))',
    border: 'rgba(168,224,99,0.3)',
    color: '#A8E063',
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const { addProfile } = useNouriq();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '', age: '', gender: 'female', height: '', weight: '', targetWeight: '', bloodGroup: '',
    type: '', goals: [], diet: '', allergies: [], conditions: [],
    wakeTime: '07:00', sleepTime: '23:00', activity: 'Moderately Active',
    lifestyle: 'Home', budget: 'Moderate',
    primaryGoal: '',
  });

  const totalSteps = 8;
  const progress = ((step + 1) / totalSteps) * 100;

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
  const toggleArray = (key, val) => {
    setForm(prev => ({
      ...prev,
      [key]: prev[key].includes(val) ? prev[key].filter(v => v !== val) : [...prev[key], val],
    }));
  };

  const nextStep = () => step < totalSteps - 1 && setStep(step + 1);
  const prevStep = () => step > 0 && setStep(step - 1);

  const handleFinish = () => {
    const profile = {
      id: `profile-${Date.now()}`,
      name: form.name || 'User',
      emoji: '🌱',
      age: parseInt(form.age) || 20,
      gender: form.gender,
      height: parseInt(form.height) || 165,
      weight: parseInt(form.weight) || 60,
      targetWeight: parseInt(form.targetWeight) || 58,
      type: form.type || 'Student',
      primaryGoal: form.primaryGoal || 'eat_nutritional',
      goals: form.goals,
      diet: form.diet || 'Vegetarian',
      allergies: form.allergies,
      conditions: form.conditions,
      lifestyle: form.lifestyle.toLowerCase().replace(/\//g, '_'),
      budget: form.budget.toLowerCase().replace(' ', '_'),
      activity: form.activity.toLowerCase().replace(/ /g, '_'),
      wakeTime: form.wakeTime,
      sleepTime: form.sleepTime,
      color: form.primaryGoal === 'weight_loss' ? '#FF6B9D' : form.primaryGoal === 'weight_gain' ? '#FFB347' : '#A8E063',
    };
    addProfile(profile);
    navigate('/profiles');
  };

  const TogglePill = ({ label, selected, onClick }) => (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      style={{
        padding: '10px 20px', borderRadius: '999px', border: 'none',
        background: selected ? 'var(--gradient-hero)' : 'rgba(255,255,255,0.06)',
        color: '#fff', fontWeight: selected ? 600 : 400, fontSize: '0.9rem',
        cursor: 'pointer', transition: 'all 0.2s ease',
        outline: selected ? 'none' : '1px solid rgba(255,255,255,0.1)',
      }}
    >{label}</motion.button>
  );

  const SelectCard = ({ label, selected, onClick, emoji }) => (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="card"
      style={{
        padding: '16px', cursor: 'pointer', textAlign: 'center', border: 'none',
        background: selected ? 'rgba(168,224,99,0.12)' : 'rgba(255,255,255,0.04)',
        outline: selected ? '2px solid #A8E063' : '1px solid rgba(255,255,255,0.08)',
        borderRadius: 'var(--radius-lg)', color: '#fff',
      }}
    >
      {emoji && <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{emoji}</div>}
      <div style={{ fontWeight: selected ? 600 : 400, fontSize: '0.9rem' }}>{label}</div>
    </motion.button>
  );

  const stepVariants = {
    enter: (dir) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  };

  const [direction, setDirection] = useState(1);
  const goNext = () => { setDirection(1); nextStep(); };
  const goBack = () => { setDirection(-1); prevStep(); };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '24px' }}>Let's get to know you 👋</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input className="input" placeholder="Name" value={form.name} onChange={e => update('name', e.target.value)} />
              <div className="grid grid-2" style={{ gap: '12px' }}>
                <input className="input" placeholder="Age" type="number" value={form.age} onChange={e => update('age', e.target.value)} />
                <select className="select" value={form.gender} onChange={e => update('gender', e.target.value)}>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="grid grid-2" style={{ gap: '12px' }}>
                <input className="input" placeholder="Height (cm)" type="number" value={form.height} onChange={e => update('height', e.target.value)} />
                <input className="input" placeholder="Weight (kg)" type="number" value={form.weight} onChange={e => update('weight', e.target.value)} />
              </div>
              <input className="input" placeholder="Target Weight (kg)" type="number" value={form.targetWeight} onChange={e => update('targetWeight', e.target.value)} />
              <select className="select" value={form.bloodGroup} onChange={e => update('bloodGroup', e.target.value)}>
                <option value="">Blood Group (optional)</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
              </select>
            </div>
          </div>
        );
      case 1:
        return (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '24px' }}>Which best describes your lifestyle? 🏠</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {PROFILE_TYPES.map(t => (
                <SelectCard key={t} label={t} selected={form.type === t} onClick={() => update('type', t)} />
              ))}
            </div>
          </div>
        );

      // ★ NEW STEP: Primary Goal Mode
      case 2:
        return (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '8px' }}>Choose Your Primary Mode ✨</h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '24px', fontSize: '0.9rem' }}>
              This shapes your entire NOURIQ experience — meals, plans, and coaching
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {PRIMARY_GOALS.map(g => (
                <motion.button
                  key={g.value}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => update('primaryGoal', g.value)}
                  style={{
                    padding: '24px', borderRadius: '20px', border: 'none',
                    background: form.primaryGoal === g.value ? g.gradient : 'rgba(255,255,255,0.03)',
                    outline: form.primaryGoal === g.value ? `2px solid ${g.border}` : '1px solid rgba(255,255,255,0.08)',
                    cursor: 'pointer', textAlign: 'left', color: '#fff',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      width: '56px', height: '56px', borderRadius: '16px',
                      background: `${g.color}20`, border: `1px solid ${g.color}40`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.8rem', flexShrink: 0,
                    }}>{g.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '2px' }}>{g.title}</div>
                      <div style={{ fontSize: '0.8rem', color: g.color, fontWeight: 600, marginBottom: '6px' }}>{g.subtitle}</div>
                      <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.4 }}>{g.desc}</div>
                    </div>
                    {form.primaryGoal === g.value && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{
                          width: '28px', height: '28px', borderRadius: '50%',
                          background: g.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.9rem', flexShrink: 0,
                        }}
                      >✓</motion.div>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '24px' }}>What do you want to achieve? 🎯</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {GOALS.map(g => (
                <TogglePill key={g} label={g} selected={form.goals.includes(g)} onClick={() => toggleArray('goals', g)} />
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '24px' }}>Your food preferences 🍽️</h2>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '12px', color: 'rgba(255,255,255,0.6)' }}>Diet Type</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
              {DIETS.map(d => (
                <TogglePill key={d} label={d} selected={form.diet === d} onClick={() => update('diet', d)} />
              ))}
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '12px', color: 'rgba(255,255,255,0.6)' }}>Allergies</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {ALLERGIES.map(a => (
                <TogglePill key={a} label={a} selected={form.allergies.includes(a)} onClick={() => toggleArray('allergies', a)} />
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '16px' }}>Health conditions? (optional) 🏥</h2>
            <div style={{
              padding: '12px 16px', borderRadius: 'var(--radius-lg)', marginBottom: '20px',
              background: 'rgba(116, 185, 255, 0.08)', border: '1px solid rgba(116, 185, 255, 0.2)',
              fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)',
            }}>
              ℹ️ NOURIQ provides smart lifestyle-based food guidance and does not replace professional medical treatment. Always consult your doctor.
            </div>
            <div style={{ maxHeight: '340px', overflowY: 'auto', paddingRight: '8px' }}>
              {Object.entries(CONDITIONS).map(([cat, items]) => (
                <div key={cat} style={{ marginBottom: '16px' }}>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '1px', marginBottom: '8px' }}>{cat}</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {items.map(c => (
                      <TogglePill key={c} label={c} selected={form.conditions.includes(c)} onClick={() => toggleArray('conditions', c)} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 6:
        return (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '24px' }}>Your daily routine ⏰</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="grid grid-2" style={{ gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '4px', display: 'block' }}>Wake Time</label>
                  <input className="input" type="time" value={form.wakeTime} onChange={e => update('wakeTime', e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '4px', display: 'block' }}>Sleep Time</label>
                  <input className="input" type="time" value={form.sleepTime} onChange={e => update('sleepTime', e.target.value)} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '4px', display: 'block' }}>Activity Level</label>
                <select className="select" value={form.activity} onChange={e => update('activity', e.target.value)}>
                  {ACTIVITIES.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', display: 'block' }}>Meal Environment</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {MEAL_ENVS.map(m => (
                    <SelectCard key={m} label={m} selected={form.lifestyle === m} onClick={() => update('lifestyle', m)} />
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', display: 'block' }}>Budget</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {BUDGETS.map(b => (
                    <SelectCard key={b} label={b} selected={form.budget === b} onClick={() => update('budget', b)} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 7:
        return (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '16px' }}>
              You're all set, {form.name || 'friend'}! 🎉
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>Here's your profile summary</p>

            <div className="card" style={{ textAlign: 'left', padding: '20px', marginBottom: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.9rem' }}>
                {[
                  ['Name', form.name], ['Age', form.age], ['Type', form.type], ['Diet', form.diet],
                  ['Primary Goal', form.primaryGoal?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) || '—'],
                  ['Goals', form.goals.join(', ') || 'None'], ['Activity', form.activity],
                ].map(([k, v]) => (
                  <div key={k}>
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>{k}: </span>
                    <span style={{ fontWeight: 600 }}>{v || '—'}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Confetti */}
            <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 100 }}>
              {['🍎', '🥑', '🥕', '🍋', '🥦', '🎉', '✨', '🌿', '💚', '🔥'].map((e, i) => (
                <div key={i} style={{
                  position: 'absolute', left: `${10 + i * 9}%`, top: '-5%',
                  fontSize: '1.5rem', animation: `confetti-fall ${3 + Math.random() * 3}s ${i * 0.2}s linear forwards`,
                }}>{e}</div>
              ))}
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark-bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px' }}>
      {/* Progress Bar */}
      <div style={{ width: '100%', maxWidth: '500px', marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>Step {step + 1} of {totalSteps}</span>
          <span className="gradient-text" style={{ fontSize: '0.85rem', fontWeight: 600 }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
            style={{ height: '100%', borderRadius: '3px', background: 'var(--gradient-hero)' }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div style={{ width: '100%', maxWidth: '500px', flex: 1 }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div style={{ width: '100%', maxWidth: '500px', display: 'flex', gap: '12px', marginTop: '32px' }}>
        {step > 0 && (
          <button className="btn btn-secondary" onClick={goBack}>← Back</button>
        )}
        <button className="btn btn-primary" style={{ flex: 1 }}
          onClick={step === totalSteps - 1 ? handleFinish : goNext}>
          {step === totalSteps - 1 ? 'Enter My Dashboard →' : 'Next →'}
        </button>
      </div>
    </div>
  );
}
