// ========================================
// NOURIQ — Ask NOURIQ Chat (AI Coach)
// ========================================

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNouriq } from '../hooks/useNouriq';

export default function Chat() {
  const { selectedProfile } = useNouriq();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hey ${selectedProfile?.name || 'there'}! 👋 I'm Nori, your AI nutrition coach. Ask me anything about food, health, or nutrition! 🌿` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const profile = selectedProfile || { name: 'User', goals: [], diet: 'Vegetarian', conditions: [] };

  const suggestions = [
    "What can I eat after gym?",
    "Suggest dinner for PCOS",
    "I'm craving something sweet 🍫",
    "Help me gain weight healthily",
    "What to eat before exam?",
    "Hostel meal ideas",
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

    const systemPrompt = `You are Nori, NOURIQ's friendly AI nutrition coach. You are warm, encouraging, knowledgeable about Indian food and nutrition science. You give personalized advice based on the user's profile: Name: ${profile.name}, Age: ${profile.age || 20}, Diet: ${profile.diet}, Goals: ${profile.goals?.join(', ') || 'general health'}, Conditions: ${profile.conditions?.join(', ') || 'none'}. Keep responses concise (under 150 words), use food emojis naturally, and always be practical and supportive.`;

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
          max_tokens: 500,
          system: systemPrompt,
          messages: [...messages.filter(m => m.role !== 'system').slice(-10), userMsg].map(m => ({
            role: m.role === 'assistant' ? 'assistant' : 'user',
            content: m.content,
          })),
        }),
      });

      if (!resp.ok) throw new Error('API error');
      const data = await resp.json();
      const assistantMsg = data.content?.[0]?.text || 'Let me think about that...';
      setMessages(prev => [...prev, { role: 'assistant', content: assistantMsg }]);
    } catch {
      // Fallback responses
      const fallbacks = [
        `Great question, ${profile.name}! 🌿 For your ${profile.diet} diet, I'd recommend starting with protein-rich options like paneer, dal, or sprouts. They'll keep you full and energized! Try adding a handful of nuts as a snack too 💪`,
        `Here's a smart tip for you! 🧠 Since you're focused on ${profile.goals?.[0] || 'health'}, try eating your meals at regular intervals - every 3-4 hours. This keeps your metabolism active and prevents overeating 🍽️`,
        `Love that you're thinking about nutrition! 💚 A simple rule: fill half your plate with veggies, quarter with protein, and quarter with whole grains. Add a side of curd for probiotics! Your gut will thank you 🥗`,
        `Perfect timing to ask! ✨ For a quick and healthy snack, try makhana (fox nuts) roasted with a pinch of turmeric and black pepper. It's low-cal, high-protein, and incredibly satisfying! 🌰`,
      ];
      setMessages(prev => [...prev, { role: 'assistant', content: fallbacks[Math.floor(Math.random() * fallbacks.length)] }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 20px)', padding: '0' }}>
      {/* Header */}
      <div style={{
        padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: '12px',
      }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #A8E063, #FFB347, #FF6B9D)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem',
        }}>😊</div>
        <div>
          <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Ask NOURIQ</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#A8E063' }} />
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>Online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                gap: '8px',
              }}
            >
              {msg.role === 'assistant' && (
                <div style={{
                  width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                  background: 'linear-gradient(135deg, #A8E063, #FFB347)', marginTop: '4px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem',
                }}>😊</div>
              )}
              <div style={{
                maxWidth: '75%', padding: '12px 16px', borderRadius: '16px',
                background: msg.role === 'user'
                  ? 'linear-gradient(135deg, rgba(168,224,99,0.2), rgba(255,179,71,0.15))'
                  : 'rgba(255,255,255,0.06)',
                border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.08)',
                fontSize: '0.9rem', lineHeight: 1.5,
                borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
                borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '16px',
              }}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #A8E063, #FFB347)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem',
            }}>🤔</div>
            <div style={{
              padding: '12px 16px', borderRadius: '16px', borderBottomLeftRadius: '4px',
              background: 'rgba(255,255,255,0.06)', display: 'flex', gap: '4px',
            }}>
              {[0, 1, 2].map(i => (
                <motion.div key={i} animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                  style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)' }} />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div style={{ padding: '0 24px 8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {suggestions.map(s => (
            <button key={s} className="badge badge-lime" style={{ cursor: 'pointer', padding: '6px 14px', border: 'none', fontSize: '0.8rem' }}
              onClick={() => sendMessage(s)}>{s}</button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: '12px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '12px' }}>
        <input ref={inputRef} className="input" placeholder="Ask Nori anything about nutrition..."
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
          style={{ fontSize: '0.95rem' }} />
        <button className="btn btn-primary" onClick={() => sendMessage(input)} disabled={!input.trim() || isTyping}
          style={{ padding: '12px 20px', flexShrink: 0 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
