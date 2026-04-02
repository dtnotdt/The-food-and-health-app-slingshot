// ========================================
// NOURIQ — Cinematic Burger-Opens-To-Salad Intro
// Premium Apple-Health style 3D parallax disassemble
// ========================================

import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// =========================================
// LOADING SCREEN
// =========================================
function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const img1 = new Image(); img1.src = '/images/burger.png';
    const img2 = new Image(); img2.src = '/images/salad.png';

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return Math.min(100, prev + Math.random() * 15 + 5);
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: '#0a0a0f',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '32px',
      }}
    >
      <motion.div animate={{ scale: [1, 1.04, 1] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
        <span className="gradient-text" style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-1.5px' }}>
          NOURIQ
        </span>
      </motion.div>
      <div style={{
        width: '240px', height: '2px', borderRadius: '4px',
        background: 'rgba(255,255,255,0.06)', overflow: 'hidden',
      }}>
        <motion.div
          style={{
            height: '100%', borderRadius: '4px',
            background: 'linear-gradient(90deg, #A8E063, #FFB347, #FF6B9D)',
          }}
          animate={{ width: `${Math.min(100, progress)}%` }}
        />
      </div>
      <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '5px', textTransform: 'uppercase', fontWeight: 600 }}>
        Initializing Life
      </span>
    </motion.div>
  );
}

// =========================================
// FLOATING PARTICLES (Healthy Assembly)
// =========================================
function FloatingParticles({ active, mode }) {
  const particles = useMemo(() =>
    Array.from({ length: 45 }, (_, i) => ({
      id: i,
      emoji: mode === 'unhealthy' 
        ? ['🍔', '🍟', '🍕', '🧈', '🧂', '🥱', '🍩'][i % 7] 
        : ['🥦', '🥑', '🥕', '✨', '🌿', '🌱', '💧', '🍋', '🥬', '🫑', '🍎'][i % 11],
      left: `${2 + Math.random() * 96}%`,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 6,
      size: 10 + Math.random() * 20,
    })), [mode]);

  if (!active) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 4, overflow: 'hidden' }}>
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: window.innerHeight + 50, scale: 0 }}
          animate={{ opacity: [0, mode==='unhealthy' ? 0.3 : 0.8, 0], y: -200, scale: [0, 1.5, 0.5] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute', left: p.left,
            fontSize: `${p.size}px`,
            filter: mode === 'unhealthy' ? 'grayscale(0.6) blur(1px)' : 'none'
          }}
        >
          {p.emoji}
        </motion.div>
      ))}
    </div>
  );
}

// =========================================
// MAIN ANIMATED EXPERIENCE
// =========================================
export default function IntroExperience() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleLoad = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) setScrollProgress(Math.min(1, scrollTop / docHeight));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (scrollProgress > 0.98) {
      const t = setTimeout(() => navigate('/login'), 500);
      return () => clearTimeout(t);
    }
  }, [scrollProgress, navigate]);

  // ---- STORYLINE MATH ----
  // Phase 1 (0-15%): Static Unhealthy Burger sitting heavy.
  // Phase 2 (15-45%): 5-Layer Floating Disassembly.
  // Phase 3 (45-65%): Old food dissolves out, Salad starts arriving.
  // Phase 4 (65-85%): Salad full reveal with glowing orbits.
  // Phase 5 (85-100%): CTA pushing downwards.

  const splitAmount = Math.max(0, Math.min(1, (scrollProgress - 0.15) / 0.30)); 
  const dissolveAmount = Math.max(0, Math.min(1, (scrollProgress - 0.40) / 0.20));
  const saladAmount = Math.max(0, Math.min(1, (scrollProgress - 0.45) / 0.25));

  // 5 Slices logic
  // Slice 1: Top Bun (inset 0 0 72% 0) — Fly UP high
  const s1_Y = -splitAmount * 400;
  const s1_R = splitAmount * 18;
  const s1_S = 1 + splitAmount * 0.15;

  // Slice 2: Greens/Toppings (inset 26% 0 54% 0) — Fly UP slightly
  const s2_Y = -splitAmount * 180;
  const s2_R = -splitAmount * 8;
  const s2_S = 1 + splitAmount * 0.1;

  // Slice 3: Patty (inset 44% 0 36% 0) — Stays relatively central, slight expansion
  const s3_Y = splitAmount * 20;
  const s3_R = splitAmount * 4;
  const s3_S = 1 + splitAmount * 0.05;

  // Slice 4: Cheese/Sauce (inset 62% 0 18% 0) — Fly DOWN slightly
  const s4_Y = splitAmount * 200;
  const s4_R = -splitAmount * 12;
  const s4_S = 1 + splitAmount * 0.1;

  // Slice 5: Bottom Bun (inset 80% 0 0 0) — Fly DOWN low
  const s5_Y = splitAmount * 400;
  const s5_R = splitAmount * 14;
  const s5_S = 1 + splitAmount * 0.15;

  const burgerOpacity = 1 - dissolveAmount;
  
  // Salad reveals
  const saladScale = 0.5 + saladAmount * 0.6;
  const saladOpacity = saladAmount;
  const saladRotate = (1 - saladAmount) * -45;

  const glowIntensity = saladAmount;

  // Text Sections mapping
  const showS1 = scrollProgress < 0.20;
  const showS2 = scrollProgress >= 0.18 && scrollProgress < 0.42;
  const showS3 = scrollProgress >= 0.40 && scrollProgress < 0.65;
  const showS4 = scrollProgress >= 0.62 && scrollProgress < 0.88;
  const showS5 = scrollProgress >= 0.85;

  const imgSize = 'min(560px, 85vw)';

  return (
    <>
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={handleLoad} />}
      </AnimatePresence>

      <div style={{ background: '#0a0a0f' }}>

        {/* ====== FIXED VISUAL LAYER ====== */}
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', perspective: '1200px'
        }}>
          {/* Ambient Glows */}
          <div style={{
            position: 'absolute', width: '800px', height: '800px', borderRadius: '50%',
            background: `radial-gradient(circle, rgba(168,224,99,${glowIntensity * 0.12}) 0%, transparent 65%)`,
            top: '50%', left: '50%', transform: `translate(-50%, -50%) scale(${1 + glowIntensity})`, 
            filter: 'blur(90px)', pointerEvents: 'none', transition: 'all 0.1s linear'
          }} />

          {/* Deep Space Background for Unhealthy Start */}
          <div style={{
            position: 'absolute', inset: 0, zIndex: -1,
            background: `radial-gradient(circle at center, rgba(30,10,10,${(1-saladOpacity)*0.5}) 0%, #0a0a0f 70%)`
          }} />

          {/* =========================================
             BURGER 5-LAYER PARALLAX DISASSEMBLY
          ========================================= */}
          {burgerOpacity > 0 && (
            <div style={{ position: 'absolute', width: imgSize, height: imgSize, transformStyle: 'preserve-3d' }}>
              
              {/* Slice 5: Bottom */}
              <div style={{
                position: 'absolute', inset: 0, opacity: burgerOpacity,
                transform: `translateY(${s5_Y}px) scale(${s5_S}) rotateZ(${s5_R}deg) rotateX(${splitAmount * 15}deg)`,
                clipPath: 'inset(80% 0 0 0)',
                filter: `drop-shadow(0 ${30*splitAmount}px ${30*splitAmount}px rgba(0,0,0,0.8))`
              }}><img src="/images/burger.png" style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt="" /></div>

              {/* Slice 4: Cheese */}
              <div style={{
                position: 'absolute', inset: 0, opacity: burgerOpacity,
                transform: `translateY(${s4_Y}px) scale(${s4_S}) rotateZ(${s4_R}deg) rotateX(${splitAmount * -10}deg)`,
                clipPath: 'inset(60% 0 18% 0)',
                filter: `drop-shadow(0 ${20*splitAmount}px ${20*splitAmount}px rgba(0,0,0,0.7))`
              }}><img src="/images/burger.png" style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt="" /></div>

              {/* Slice 3: Patty */}
              <div style={{
                position: 'absolute', inset: 0, opacity: burgerOpacity,
                transform: `translateY(${s3_Y}px) scale(${s3_S}) rotateZ(${s3_R}deg)`,
                clipPath: 'inset(42% 0 36% 0)',
                filter: `drop-shadow(0 ${10*splitAmount}px ${10*splitAmount}px rgba(0,0,0,0.6))`
              }}><img src="/images/burger.png" style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt="" /></div>

              {/* Slice 2: Greens */}
              <div style={{
                position: 'absolute', inset: 0, opacity: burgerOpacity,
                transform: `translateY(${s2_Y}px) scale(${s2_S}) rotateZ(${s2_R}deg) rotateX(${splitAmount * 10}deg)`,
                clipPath: 'inset(26% 0 54% 0)',
                filter: `drop-shadow(0 ${-20*splitAmount}px ${20*splitAmount}px rgba(0,0,0,0.7))`
              }}><img src="/images/burger.png" style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt="" /></div>

              {/* Slice 1: Top Bun */}
              <div style={{
                position: 'absolute', inset: 0, opacity: burgerOpacity,
                transform: `translateY(${s1_Y}px) scale(${s1_S}) rotateZ(${s1_R}deg) rotateX(${splitAmount * -15}deg)`,
                clipPath: 'inset(0 0 72% 0)',
                filter: `drop-shadow(0 ${-30*splitAmount}px ${30*splitAmount}px rgba(0,0,0,0.8))`
              }}><img src="/images/burger.png" style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt="" /></div>
              
            </div>
          )}

          {/* =========================================
             SALAD (ASSEMBLING)
          ========================================= */}
          {saladOpacity > 0 && (
            <div style={{
              position: 'absolute', width: imgSize, height: imgSize,
              opacity: saladOpacity,
              transform: `scale(${saladScale}) rotate(${saladRotate}deg)`,
              filter: `drop-shadow(0 40px 60px rgba(168,224,99,${saladOpacity * 0.3})) brightness(${0.7 + saladOpacity * 0.4})`,
            }}>
              <img src="/images/salad.png" alt="Salad Assembly" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              
              {/* Floating Health Badges near the salad when fully assembled */}
              {saladOpacity > 0.8 && (
                <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} style={{ position: 'absolute', top: '10%', right: '-10%' }}>
                  <div className="glass-panel" style={{ padding: '8px 16px', fontSize: '0.85rem', fontWeight: 700, color: '#A8E063' }}>+120 NOURISH SCORE</div>
                </motion.div>
              )}
              {saladOpacity > 0.9 && (
                <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} style={{ position: 'absolute', bottom: '20%', left: '-15%' }}>
                  <div className="glass-panel" style={{ padding: '8px 16px', fontSize: '0.85rem', fontWeight: 700, color: '#FFB347' }}>🔥 HIGH PROTEIN</div>
                </motion.div>
              )}
            </div>
          )}
        </div>

        {/* Particles */}
        <FloatingParticles active={scrollProgress < 0.25} mode="unhealthy" />
        <FloatingParticles active={saladAmount > 0.1} mode="healthy" />

        {/* ====== SCROLLABLE TEXT SECTIONS ====== */}
        <div style={{ position: 'relative', zIndex: 5 }}>

          {/* 1. Unhealthy Status Quo */}
          <div style={{ height: '120vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
            <motion.div
              initial={{ opacity: 0, y: 50, filter: 'blur(5px)' }}
              animate={loaded ? { opacity: showS1 ? 1 : 0, y: showS1 ? 0 : -50, filter: showS1 ? 'blur(0px)' : 'blur(5px)' } : {}}
              transition={{ duration: 0.8 }}
            >
              <h1 style={{ fontSize: 'clamp(2.8rem, 6.5vw, 6rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-2px', textShadow: '0 10px 40px rgba(0,0,0,0.8)' }}>
                <span style={{ color: '#fff' }}>This is not a</span><br />
                <span style={{ color: 'rgba(255,107,157,1)' }}>boring diet app.</span>
              </h1>
              <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', maxWidth: '480px', margin: '24px auto', textShadow: '0 4px 10px rgba(0,0,0,0.8)' }}>
                We don't do tedious calorie tracking or strict generic rules. Scroll to step into the future of food intelligence.
              </p>
            </motion.div>
            <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ position: 'absolute', bottom: '15vh' }}>
              <div style={{ width: '1px', height: '80px', background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
            </motion.div>
          </div>

          {/* 2. Disassembly Action */}
          <div style={{ height: '120vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
            <motion.div animate={{ opacity: showS2 ? 1 : 0, y: showS2 ? 0 : 50, filter: showS2 ? 'blur(0px)' : 'blur(10px)' }} transition={{ duration: 0.5 }}>
              <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, textShadow: '0 10px 30px rgba(0,0,0,0.9)' }}>
                <span style={{ color: '#fff' }}>Break out of </span><br />
                <span className="gradient-text">the junk loop.</span>
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', maxWidth: '400px', margin: '16px auto', textShadow: '0 4px 10px rgba(0,0,0,0.9)' }}>
                Deconstruct your bad habits. See exactly what affects your brain fog, energy, and gut.
              </p>
            </motion.div>
          </div>

          {/* 3. Transition to Wellness */}
          <div style={{ height: '120vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
            <motion.div animate={{ opacity: showS3 ? 1 : 0, scale: showS3 ? 1 : 0.9 }} transition={{ duration: 0.6 }}>
              <h2 style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)', fontWeight: 900, lineHeight: 1.1, textShadow: '0 0px 50px rgba(168,224,99,0.4)' }}>
                <span className="gradient-text">Transform</span><br />
                <span style={{ color: '#fff' }}>your choices.</span>
              </h2>
            </motion.div>
          </div>

          {/* 4. The Salad / The Solution */}
          <div style={{ height: '120vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
            <motion.div animate={{ opacity: showS4 ? 1 : 0, y: showS4 ? 0 : 40 }} transition={{ duration: 0.5 }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)', fontWeight: 900, marginBottom: '24px', letterSpacing: '-1px' }}>
                <span style={{ color: '#fff' }}>AI that helps you</span><br />
                <span className="gradient-text">eat radically smarter.</span>
              </h2>
              <div style={{
                display: 'flex', flexWrap: 'wrap', gap: '14px',
                justifyContent: 'center', maxWidth: '650px',
              }}>
                {[
                  '🩺 Disease Profiles', '🎮 Goal Gamification', '🏡 Mess & Hostel Mode',
                  '👨‍👩‍👧 Family Architecture', '🧠 Nori AI Coach', '🥗 Adaptive Swaps',
                  '📊 Nourish Analytics', '⏳ Perfect Timing',
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05, y: -2 }}
                    style={{
                      padding: '12px 24px', borderRadius: '12px',
                      background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.9)',
                      backdropFilter: 'blur(10px)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                    }}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* 5. Final CTA */}
          <div style={{ height: '120vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
            <motion.div animate={{ opacity: showS5 ? 1 : 0, y: showS5 ? 0 : 40 }} transition={{ duration: 0.6 }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #A8E063, #FFB347, #FF6B9D)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '2rem', boxShadow: '0 10px 40px rgba(168,224,99,0.4)' }}>
                ✨
              </div>
              <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: '24px', letterSpacing: '-2px' }}>
                <span style={{ color: '#fff' }}>Meet</span>{' '}
                <span className="gradient-text">NOURIQ.</span>
              </h2>
              <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', maxWidth: '400px', margin: '0 auto 40px' }}>
                Smarter meals, personalized to your exact body and conditions.
              </p>
              <button
                className="btn btn-primary btn-lg"
                style={{ fontSize: '1.2rem', padding: '20px 48px', pointerEvents: 'auto', boxShadow: '0 15px 40px rgba(168,224,99,0.3)' }}
                onClick={() => navigate('/login')}
              >
                Experience Now →
              </button>
            </motion.div>
          </div>
        </div>

        {/* ====== PROGRESS / NAVBAR ====== */}
        <div style={{
          position: 'fixed', top: 0, left: 0, zIndex: 100,
          height: '4px', width: `${scrollProgress * 100}%`,
          background: 'linear-gradient(90deg, #A8E063, #FFB347, #FF6B9D)',
          boxShadow: '0 0 20px rgba(168,224,99,0.5)'
        }} />

        <motion.nav
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
            padding: '24px 40px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'linear-gradient(180deg, rgba(8,8,12,0.9) 0%, transparent 100%)',
          }}
        >
          <span className="gradient-text" style={{ fontSize: '1.6rem', fontWeight: 900, letterSpacing: '-1px' }}>NOURIQ</span>
          <button className="btn" style={{ padding: '10px 24px', fontSize: '0.9rem', color: '#fff', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', backdropFilter: 'blur(10px)' }}
            onClick={() => navigate('/login')}>
            Skip Intel →
          </button>
        </motion.nav>
      </div>
    </>
  );
}

