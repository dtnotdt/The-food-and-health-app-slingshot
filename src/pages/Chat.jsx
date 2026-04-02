// ========================================
// NOURIQ — Ask NOURIQ Chat (AI Coach)
// Upgraded with centralized AI service
// ========================================

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';
import { buildChatContext } from '../utils/aiContextBuilder';
import { callClaude, derivePrimaryGoal } from '../utils/aiService';

export default function Chat() {
  const { selectedProfile, todayLog, getWeeklyStats, getProfileStreaks } = useNouriq();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hey ${selectedProfile?.name || 'there'}! 👋 I'm Nori, your AI nutrition coach. Ask me anything about food, health, or nutrition! 🌿` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const profile = selectedProfile || { name: 'User', goals: [], diet: 'Vegetarian', conditions: [] };
  const goal = derivePrimaryGoal(profile);

  const suggestions = [
    "What can I eat after gym?",
    "Suggest dinner for PCOS",
    "I'm craving something sweet 🍫",
    goal === 'weight_gain' ? "Help me gain weight healthily" : "How to reduce cravings?",
    "What to eat before exam?",
    goal === 'weight_loss' ? "Low calorie dinner ideas" : "High protein snack ideas",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const systemPrompt = buildChatContext({
      profile,
      weeklyStats: getWeeklyStats(),
      todayLog,
      streaks: getProfileStreaks()
    });

    try {
      const response = await callClaude({
        systemPrompt,
        messages: [...messages.filter(m => m.role !== 'system').slice(-10), userMsg],
        maxTokens: 600,
      });
      setMessages(prev => [...prev, { role: 'assistant', content: response || 'Let me think about that...' }]);
    } catch (error) {
      console.error("Claude API Error:", error);
      const goalFallbacks = {
        weight_loss: [
          `Great question, ${profile.name}! 🔥 Since you're focused on weight loss, try high-volume, low-calorie foods like cucumber raita, clear soups, and steamed veggies. They fill you up without piling on calories! Keep your protein high with paneer/dal/eggs 💪`,
          `Smart thinking! 🧠 For your weight loss journey, eat your biggest meal at lunch instead of dinner. Your metabolism is strongest mid-day. Try a protein-rich lunch like dal + roti + salad, and keep dinner light 🥗`,
          `Here's a game-changer! ✨ Replace one chapati with a big bowl of salad at dinner. You'll save 120+ calories daily while getting loads of fiber and vitamins. Small swaps = big results over 30 days 🌱`,
        ],
        weight_gain: [
          `Hey ${profile.name}! 💪 For healthy weight gain, add calorie-dense foods to every meal: ghee on roti, nuts in smoothies, banana-PB shakes between meals. You need ~${Math.round((profile.weight || 60) * 1.8)}g protein daily 🍗`,
          `Smart move asking! 🧠 Eat 5-6 smaller meals instead of 3 big ones. Try a mass gainer shake: banana + oats + peanut butter + milk = 500+ calories easily. Post-workout protein is crucial! 🥛`,
          `Here's your growth hack! 🚀 Add a handful of mixed nuts (almonds, cashews, walnuts) between every meal. That's an extra 300-400 calories of clean nutrition daily. Consistency is everything! 🌰`,
        ],
        eat_nutritional: [
          `Love that you care about nutrition, ${profile.name}! 💚 A simple rule: fill half your plate with colorful veggies, quarter with protein (paneer/dal/tofu), quarter with whole grains. Add curd for probiotics! 🥗`,
          `Great tip for you! ✨ Eat the rainbow — aim for 5 different colored vegetables daily. Each color = different vitamins and antioxidants. Your body will thank you with better energy and glowing skin 🌈`,
          `Here's a smart nutritional hack! 🧠 Soak your nuts overnight and eat them first thing in the morning. Soaking activates enzymes and makes nutrients 40% more bioavailable. Try almonds + walnuts 🌰`,
        ],
      };
      const pool = goalFallbacks[goal] || goalFallbacks.eat_nutritional;
      setMessages(prev => [...prev, { role: 'assistant', content: pool[Math.floor(Math.random() * pool.length)] }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 20px)' }}>
      <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #A8E063, #FFB347, #FF6B9D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>😊</div>
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Ask NOURIQ</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#A8E063' }} />
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Online</span>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', gap: '8px' }}>
              {msg.role === 'assistant' && (<div style={{ width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg, #A8E063, #FFB347)', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>😊</div>)}
              <div style={{ maxWidth: '75%', padding: '12px 16px', borderRadius: '16px', background: msg.role === 'user' ? 'linear-gradient(135deg, rgba(168,224,99,0.2), rgba(255,179,71,0.15))' : 'rgba(255,255,255,0.06)', border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.08)', fontSize: '0.9rem', lineHeight: 1.5, borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px', borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '16px', whiteSpace: 'pre-wrap' }}>{msg.content}</div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isTyping && (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, #A8E063, #FFB347)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>🤔</div>
          <div style={{ padding: '12px 16px', borderRadius: '16px', borderBottomLeftRadius: '4px', background: 'rgba(255,255,255,0.06)', display: 'flex', gap: '4px' }}>
            {[0, 1, 2].map(i => (<motion.div key={i} animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }} style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }} />))}
          </div>
        </motion.div>)}
        <div ref={messagesEndRef} />
      </div>
      {messages.length <= 2 && (<div style={{ padding: '0 24px 8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>{suggestions.map(s => (<button key={s} className="badge badge-lime" style={{ cursor: 'pointer', padding: '6px 14px', border: 'none', fontSize: '0.8rem' }} onClick={() => sendMessage(s)}>{s}</button>))}</div>)}
      <div style={{ padding: '12px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '12px' }}>
        <input ref={inputRef} className="input" placeholder="Ask Nori anything about nutrition..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage(input)} style={{ fontSize: '0.95rem' }} />
        <button className="btn btn-primary" onClick={() => sendMessage(input)} disabled={!input.trim() || isTyping} style={{ padding: '12px 20px', flexShrink: 0 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
        </button>
      </div>
    </div>
  );
}
