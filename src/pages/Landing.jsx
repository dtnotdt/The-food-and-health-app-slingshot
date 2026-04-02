// ========================================
// NOURIQ — Premium Hero Landing Page v2
// Inspired by: Apple Health × Duolingo × Netflix × webgi-jewelry
// ========================================

import { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion, useInView, useScroll, useTransform, useMotionValue, animate } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';

// =========================================
// 3D FOOD OBJECT COMPONENTS
// =========================================
function Apple({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.3;
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.5) * 0.3;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.4}>
      <mesh ref={ref} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#e74c3c" roughness={0.3} metalness={0.1} emissive="#e74c3c" emissiveIntensity={0.1} />
      </mesh>
    </Float>
  );
}

function Avocado({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * 0.2;
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.4 + 1) * 0.3;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.3}>
      <mesh ref={ref} position={position} scale={[0.6, 0.8, 0.6]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#27ae60" roughness={0.4} emissive="#27ae60" emissiveIntensity={0.08} />
      </mesh>
    </Float>
  );
}

function Smoothie({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.15;
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.6 + 2) * 0.2;
    }
  });
  return (
    <Float speed={1} rotationIntensity={0.2}>
      <mesh ref={ref} position={position}>
        <cylinderGeometry args={[0.25, 0.35, 0.9, 32]} />
        <meshStandardMaterial color="#FF6B9D" roughness={0.3} emissive="#FF6B9D" emissiveIntensity={0.15} />
      </mesh>
    </Float>
  );
}

function Lemon({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.25;
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.45 + 3) * 0.25;
    }
  });
  return (
    <Float speed={1.3} rotationIntensity={0.5}>
      <mesh ref={ref} position={position} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="#f1c40f" roughness={0.3} emissive="#f1c40f" emissiveIntensity={0.12} />
      </mesh>
    </Float>
  );
}

function Broccoli({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.2;
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.55 + 4) * 0.3;
    }
  });
  return (
    <Float speed={1.1} rotationIntensity={0.3}>
      <group ref={ref} position={position}>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.08, 0.12, 0.4, 8]} />
          <meshStandardMaterial color="#6d8a4e" roughness={0.5} />
        </mesh>
        {[[-0.1, 0.1, 0], [0.1, 0.15, 0.05], [0, 0.2, -0.08], [-0.05, 0.05, 0.1]].map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#2ecc71" roughness={0.4} emissive="#2ecc71" emissiveIntensity={0.08} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Walnut({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.3;
      ref.current.rotation.z = clock.getElapsedTime() * 0.2;
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.5 + 5) * 0.2;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#8B4513" roughness={0.6} emissive="#8B4513" emissiveIntensity={0.05} />
      </mesh>
    </Float>
  );
}

function WaterDrop({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.7 + 6) * 0.25;
    }
  });
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 12; i++) {
      const t = i / 11;
      const r = Math.sin(t * Math.PI) * 0.25 * (1 - t * 0.3);
      pts.push(new THREE.Vector2(r, t * 0.7 - 0.35));
    }
    return pts;
  }, []);
  return (
    <Float speed={1.6} rotationIntensity={0.2}>
      <mesh ref={ref} position={position}>
        <latheGeometry args={[points, 16]} />
        <meshStandardMaterial color="#74B9FF" roughness={0.1} metalness={0.3} transparent opacity={0.85} emissive="#74B9FF" emissiveIntensity={0.15} />
      </mesh>
    </Float>
  );
}

function OatBowl({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.15;
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 0.35 + 7) * 0.2;
    }
  });
  return (
    <Float speed={0.8} rotationIntensity={0.2}>
      <group ref={ref} position={position}>
        <mesh>
          <torusGeometry args={[0.35, 0.12, 16, 32]} />
          <meshStandardMaterial color="#DEB887" roughness={0.5} emissive="#DEB887" emissiveIntensity={0.05} />
        </mesh>
        {[0, 0.8, 1.6, 2.4, 3.2, 4.0].map((a, i) => (
          <mesh key={i} position={[Math.cos(a) * 0.2, 0.05, Math.sin(a) * 0.2]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color="#F5DEB3" roughness={0.6} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function MouseParallax({ children }) {
  const ref = useRef();
  useFrame(({ pointer }) => {
    if (ref.current) {
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, pointer.x * 0.15, 0.05);
      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -pointer.y * 0.1, 0.05);
    }
  });
  return <group ref={ref}>{children}</group>;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} color="#FFF9F0" />
      <pointLight position={[5, 5, 5]} color="#A8E063" intensity={1.5} />
      <pointLight position={[-5, 3, -3]} color="#FFB347" intensity={1.2} />
      <pointLight position={[0, -3, 5]} color="#A29BFE" intensity={0.8} />
      <MouseParallax>
        <Apple position={[-3, 1.5, -1]} />
        <Avocado position={[3.5, 0.5, -2]} />
        <Smoothie position={[-2, -1, 0.5]} />
        <Lemon position={[2.5, 2, 1]} />
        <Broccoli position={[-4, -0.5, -1.5]} />
        <Walnut position={[4, -1.5, 0]} />
        <WaterDrop position={[1, 2.5, -0.5]} />
        <OatBowl position={[-1.5, -2, -1]} />
      </MouseParallax>
    </>
  );
}

// =========================================
// ANIMATED COUNTER
// =========================================
function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef();
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, target, { duration: 2, ease: 'easeOut' });
      const unsub = count.on('change', v => setDisplay(Math.round(v)));
      return () => { controls.stop(); unsub(); };
    }
  }, [isInView, target, count]);

  return <span ref={ref}>{display}{suffix}</span>;
}

// =========================================
// ANIMATED SECTION
// =========================================
function FadeInSection({ children, delay = 0, className = '' }) {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// =========================================
// FLOATING NUTRIENT PARTICLES
// =========================================
function NutrientParticles() {
  const particles = useMemo(() => {
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      emoji: ['🍎', '🥑', '🥕', '🍋', '🥦', '💧', '🌿', '✨', '🫐', '🥝'][i % 10],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 12}s`,
      duration: `${8 + Math.random() * 10}s`,
      size: `${10 + Math.random() * 16}px`,
      dx: `${-120 + Math.random() * 240}px`,
      dy: `${-350 - Math.random() * 250}px`,
    }));
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute', bottom: '-20px', left: p.left,
            fontSize: p.size,
            animation: `particle-drift ${p.duration} ${p.delay} infinite ease-out`,
            '--dx': p.dx, '--dy': p.dy,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}

// =========================================
// MARQUEE TICKER (endless brand-proof strip)
// =========================================
function MarqueeTicker() {
  const items = ['Disease-Aware AI', '•', 'Craving Intelligence', '•', 'Indian Food Native', '•', 'Family Profiles', '•', 'Streak Engine', '•', 'Budget Smart', '•', 'Hostel Mode', '•', '20+ Conditions', '•', 'AI Nutrition Coach', '•'];
  const doubled = [...items, ...items];

  return (
    <div style={{
      overflow: 'hidden', width: '100%', padding: '18px 0',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      background: 'rgba(255,255,255,0.02)',
    }}>
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
        style={{ display: 'flex', gap: '32px', whiteSpace: 'nowrap', width: 'max-content' }}
      >
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontSize: '0.85rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase',
            color: item === '•' ? 'rgba(168,224,99,0.5)' : 'rgba(255,255,255,0.35)',
          }}>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// =========================================
// PHONE MOCKUP COMPONENT
// =========================================
function PhoneMockup({ children, label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: -8 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      style={{
        width: '260px', minHeight: '440px',
        background: 'linear-gradient(145deg, rgba(18,18,26,0.95), rgba(10,10,15,0.98))',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '28px', padding: '12px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(168,224,99,0.08)',
        position: 'relative', overflow: 'hidden', flexShrink: 0,
      }}
    >
      {/* Notch */}
      <div style={{
        width: '100px', height: '24px', background: '#0a0a0f',
        borderRadius: '0 0 14px 14px', margin: '0 auto 12px',
      }} />
      {children}
      {label && (
        <div style={{
          position: 'absolute', bottom: '16px', left: 0, right: 0,
          textAlign: 'center', fontSize: '0.7rem', fontWeight: 700,
          letterSpacing: '2px', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.3)',
        }}>
          {label}
        </div>
      )}
    </motion.div>
  );
}

// =========================================
// MAIN LANDING PAGE
// =========================================
export default function Landing() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const features = [
    {
      emoji: '🧠', title: 'What Should I Eat Right Now?',
      desc: 'AI that reads your hunger, mood, sleep, conditions, and time to recommend the perfect meal.',
      gradient: 'linear-gradient(135deg, rgba(168,224,99,0.12), rgba(86,171,47,0.06))',
      glow: 'rgba(168,224,99,0.15)',
    },
    {
      emoji: '🔥', title: 'Gamified Streaks & Badges',
      desc: 'Duolingo-style habit building. Earn XP, unlock badges, and never break your streak.',
      gradient: 'linear-gradient(135deg, rgba(255,179,71,0.12), rgba(255,107,53,0.06))',
      glow: 'rgba(255,179,71,0.15)',
    },
    {
      emoji: '💊', title: 'Disease-Aware Intelligence',
      desc: 'PCOS, Diabetes, Thyroid, Anemia — your meals are filtered through your conditions.',
      gradient: 'linear-gradient(135deg, rgba(255,107,157,0.12), rgba(196,69,105,0.06))',
      glow: 'rgba(255,107,157,0.15)',
    },
    {
      emoji: '🏠', title: 'Hostel & Budget Mode',
      desc: 'Mess food optimization, tight-budget meals, and cooking-light recommendations.',
      gradient: 'linear-gradient(135deg, rgba(162,155,254,0.12), rgba(108,92,231,0.06))',
      glow: 'rgba(162,155,254,0.15)',
    },
    {
      emoji: '👨‍👩‍👧', title: 'Netflix-Style Family Profiles',
      desc: 'Each family member gets their own profile, goals, conditions, and personalized AI.',
      gradient: 'linear-gradient(135deg, rgba(116,185,255,0.12), rgba(9,132,227,0.06))',
      glow: 'rgba(116,185,255,0.15)',
    },
    {
      emoji: '🤖', title: 'Ask NOURIQ — AI Coach',
      desc: 'A conversational coach who knows your entire health history and speaks your language.',
      gradient: 'linear-gradient(135deg, rgba(255,217,61,0.12), rgba(255,149,0,0.06))',
      glow: 'rgba(255,217,61,0.15)',
    },
  ];

  const testimonials = [
    { name: 'Priya K.', avatar: '👩🏻', text: '"NOURIQ helped me manage PCOS meals without endlessly Googling. It just knows what I need."', badge: 'PCOS Warrior' },
    { name: 'Arjun M.', avatar: '🧑🏽', text: '"As a hostel student, this app is my lifeline. It works with whatever food is available."', badge: 'Hostel Mode' },
    { name: 'Sneha R.', avatar: '👩🏻‍💻', text: '"The family profiles are genius. My mom, dad, and I all get different recommendations."', badge: 'Family Plan' },
  ];

  const howItWorks = [
    { step: '01', icon: '👤', title: 'Create Your Profile', desc: 'Tell us your age, goals, conditions, diet, and allergies.' },
    { step: '02', icon: '🧠', title: 'AI Learns You', desc: 'NOURIQ builds an intelligent context from your habits and history.' },
    { step: '03', icon: '🍽️', title: 'Get Smart Meals', desc: 'Personalized, scored, and explained — every single time.' },
    { step: '04', icon: '🔥', title: 'Build Streaks', desc: 'Gamified daily check-ins keep you consistent and motivated.' },
  ];

  return (
    <div ref={containerRef} style={{ background: 'var(--dark-bg)', minHeight: '100vh', overflow: 'hidden' }}>

      {/* =========================================
         SECTION 1: HERO
         ========================================= */}
      <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        <NutrientParticles />
        {/* Ambient glow orbs */}
        <div style={{
          position: 'absolute', width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,224,99,0.08) 0%, transparent 70%)',
          top: '-200px', left: '-200px', zIndex: 0, filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,157,0.06) 0%, transparent 70%)',
          bottom: '-150px', right: '-150px', zIndex: 0, filter: 'blur(60px)',
        }} />

        {/* 3D Canvas */}
        <motion.div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: heroOpacity }}>
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }} style={{ background: 'transparent' }}>
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </Canvas>
        </motion.div>

        {/* Sticky Nav */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
            padding: '20px 40px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}
        >
          <span className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.5px' }}>
            NOURIQ
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}
              onClick={() => document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' })}>
              Features
            </button>
            <button className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '0.85rem' }}
              onClick={() => navigate('/login')}>
              Get Started
            </button>
          </div>
        </motion.nav>

        {/* Hero Content */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '20px',
        }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '6px 18px', borderRadius: '999px', marginBottom: '20px',
                background: 'rgba(168,224,99,0.1)', border: '1px solid rgba(168,224,99,0.2)',
                fontSize: '0.8rem', fontWeight: 600, color: '#A8E063', letterSpacing: '0.5px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#A8E063', animation: 'pulse-glow 2s infinite' }} />
              AI-Powered Nutrition Intelligence
            </motion.div>

            <h1 style={{
              fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)', fontWeight: 900,
              lineHeight: 1.05, marginBottom: '20px', letterSpacing: '-1px',
            }}>
              <span style={{ color: '#fff' }}>Your food app should</span><br />
              <span className="gradient-text" style={{ display: 'inline-block' }}>
                actually understand you.
              </span>
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.25rem)', color: 'rgba(255,255,255,0.5)',
              maxWidth: '540px', margin: '0 auto 36px', fontWeight: 400, lineHeight: 1.7,
            }}>
              Smarter meals, personalized to your body, budget, mood,
              and health conditions — powered by adaptive AI.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <button className="btn btn-primary btn-lg"
              onClick={() => navigate('/login')}
              style={{ fontSize: '1.05rem', padding: '16px 44px' }}>
              Start Your Journey →
            </button>
            <button className="btn btn-secondary btn-lg"
              onClick={() => document.getElementById('how-section')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
              See How It Works
            </button>
          </motion.div>

          {/* Social proof strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px', marginTop: '40px',
              color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem',
            }}
          >
            <div style={{ display: 'flex' }}>
              {['👩🏻', '🧑🏽', '👨🏻', '👩🏽‍💻'].map((a, i) => (
                <div key={i} style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(168,224,99,0.2), rgba(255,179,71,0.15))',
                  border: '2px solid var(--dark-bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.9rem', marginLeft: i > 0 ? '-10px' : 0,
                }}>{a}</div>
              ))}
            </div>
            <span>Trusted by <strong style={{ color: '#A8E063' }}>500+</strong> health-conscious users</span>
          </motion.div>
        </div>

        {/* Bottom gradient */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '150px',
          background: 'linear-gradient(transparent, var(--dark-bg))', zIndex: 3,
        }} />
      </section>

      {/* =========================================
         MARQUEE TICKER
         ========================================= */}
      <MarqueeTicker />

      {/* =========================================
         SECTION 2: STATS BAR
         ========================================= */}
      <section style={{ padding: '80px 20px', maxWidth: '1000px', margin: '0 auto' }}>
        <FadeInSection>
          <div style={{
            display: 'flex', justifyContent: 'center', gap: '60px', flexWrap: 'wrap',
          }}>
            {[
              { num: 20, suffix: '+', label: 'Health Conditions', icon: '💊' },
              { num: 50, suffix: '+', label: 'Indian Meal Types', icon: '🍛' },
              { num: 6, suffix: '', label: 'Family Profiles', icon: '👨‍👩‍👧' },
              { num: 100, suffix: '%', label: 'Contextual AI', icon: '🧠' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{s.icon}</div>
                <div className="gradient-text" style={{ fontSize: '2.8rem', fontWeight: 900, lineHeight: 1 }}>
                  <AnimatedCounter target={s.num} suffix={s.suffix} />
                </div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginTop: '4px', fontWeight: 500 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* =========================================
         SECTION 3: THE PROBLEM
         ========================================= */}
      <section style={{ padding: '60px 20px 100px', maxWidth: '900px', margin: '0 auto' }}>
        <FadeInSection>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge badge-berry" style={{ marginBottom: '12px', display: 'inline-block' }}>
              THE PROBLEM
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', fontWeight: 900, lineHeight: 1.15 }}>
              Why does healthy eating feel<br />
              <span className="gradient-text">so damn hard?</span>
            </h2>
          </div>
        </FadeInSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {[
            { icon: '🎯', text: 'Generic advice that ignores your actual body', color: 'rgba(255,107,157,0.08)' },
            { icon: '💊', text: 'Zero understanding of your health conditions', color: 'rgba(162,155,254,0.08)' },
            { icon: '💰', text: "Apps that don't know your budget or lifestyle", color: 'rgba(255,179,71,0.08)' },
            { icon: '😐', text: 'Boring trackers with zero emotional design', color: 'rgba(116,185,255,0.08)' },
          ].map((p, i) => (
            <FadeInSection key={i} delay={i * 0.1}>
              <div style={{
                display: 'flex', gap: '16px', alignItems: 'center',
                padding: '20px 24px', borderRadius: '16px',
                background: p.color, border: '1px solid rgba(255,255,255,0.06)',
                transition: 'all 0.3s ease',
              }}>
                <span style={{ fontSize: '1.8rem', flexShrink: 0 }}>{p.icon}</span>
                <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>{p.text}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* =========================================
         SECTION 4: HOW IT WORKS
         ========================================= */}
      <section id="how-section" style={{ padding: '80px 20px', maxWidth: '1000px', margin: '0 auto' }}>
        <FadeInSection>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="badge badge-lime" style={{ marginBottom: '12px', display: 'inline-block' }}>
              HOW IT WORKS
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', fontWeight: 900 }}>
              Four steps to <span className="gradient-text">eating smarter</span>
            </h2>
          </div>
        </FadeInSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
          {howItWorks.map((item, i) => (
            <FadeInSection key={i} delay={i * 0.12}>
              <div style={{
                padding: '32px 24px', borderRadius: '20px',
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                textAlign: 'center', position: 'relative',
              }}>
                <div style={{
                  fontSize: '0.7rem', fontWeight: 800, color: 'rgba(168,224,99,0.3)',
                  position: 'absolute', top: '16px', right: '20px', letterSpacing: '1px',
                }}>
                  {item.step}
                </div>
                <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* =========================================
         SECTION 5: FEATURE SHOWCASE
         ========================================= */}
      <section id="features-section" style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <FadeInSection>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="badge badge-mango" style={{ marginBottom: '12px', display: 'inline-block' }}>
              FEATURES
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', fontWeight: 900 }}>
              Everything for <span className="gradient-text">smarter nutrition</span>
            </h2>
          </div>
        </FadeInSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {features.map((f, i) => (
            <FadeInSection key={i} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, boxShadow: `0 20px 50px ${f.glow}` }}
                style={{
                  padding: '32px 28px', borderRadius: '20px',
                  background: f.gradient, border: '1px solid rgba(255,255,255,0.07)',
                  cursor: 'default', transition: 'box-shadow 0.3s ease',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{f.emoji}</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '10px' }}>{f.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.7 }}>{f.desc}</p>
              </motion.div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* =========================================
         SECTION 6: DEMO PHONE MOCKUPS
         ========================================= */}
      <section style={{ padding: '100px 20px', overflow: 'hidden' }}>
        <FadeInSection>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge badge-lavender" style={{ marginBottom: '12px', display: 'inline-block' }}>
              APP PREVIEW
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', fontWeight: 900 }}>
              See <span className="gradient-text">NOURIQ</span> in action
            </h2>
          </div>
        </FadeInSection>

        <div style={{
          display: 'flex', gap: '32px', justifyContent: 'center',
          flexWrap: 'wrap', perspective: '1200px',
        }}>
          <PhoneMockup label="Dashboard">
            <div style={{ padding: '12px' }}>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginBottom: '8px' }}>Good Morning 🌅</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Hi, Priya! 👋</div>
              <div style={{
                background: 'linear-gradient(135deg, rgba(168,224,99,0.15), rgba(86,171,47,0.08))',
                borderRadius: '16px', padding: '16px', marginBottom: '12px',
              }}>
                <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>NOURISH SCORE</div>
                <div className="gradient-text" style={{ fontSize: '2rem', fontWeight: 900 }}>78</div>
                <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)' }}>+12 from yesterday</div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['🔥 5 day streak', '💧 1.2L'].map((t, i) => (
                  <div key={i} style={{
                    flex: 1, padding: '10px', borderRadius: '12px',
                    background: 'rgba(255,255,255,0.04)', fontSize: '0.65rem',
                    textAlign: 'center', fontWeight: 600,
                  }}>{t}</div>
                ))}
              </div>
            </div>
          </PhoneMockup>

          <PhoneMockup label="Eat Now">
            <div style={{ padding: '12px' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '12px' }}>🍽️ AI Recommendation</div>
              <div style={{
                background: 'linear-gradient(135deg, rgba(255,179,71,0.12), rgba(255,107,53,0.06))',
                borderRadius: '16px', padding: '16px', marginBottom: '12px',
              }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '4px' }}>🥣</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>Masala Oats Bowl</div>
                <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>
                  Perfect for your PCOS—high fiber, low GI
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                  {[['280', 'kcal'], ['12g', 'protein'], ['92', 'score']].map(([v, l], i) => (
                    <div key={i} style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#A8E063' }}>{v}</div>
                      <div style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)' }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{
                padding: '10px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.04)', fontSize: '0.65rem',
                color: 'rgba(255,255,255,0.5)',
              }}>
                💡 <em>"Since you slept 5hrs, this fiber-rich meal helps with energy stability."</em>
              </div>
            </div>
          </PhoneMockup>

          <PhoneMockup label="AI Coach">
            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '4px' }}>🤖 Ask NOURIQ</div>
              <div style={{
                padding: '10px 14px', borderRadius: '14px', borderBottomLeftRadius: '4px',
                background: 'rgba(255,255,255,0.06)', fontSize: '0.7rem', lineHeight: 1.5,
                maxWidth: '85%',
              }}>
                Hey Priya! 👋 For your evening snack, try roasted makhana with turmeric — it's perfect for PCOS! 🌿
              </div>
              <div style={{
                padding: '10px 14px', borderRadius: '14px', borderBottomRightRadius: '4px',
                background: 'linear-gradient(135deg, rgba(168,224,99,0.15), rgba(255,179,71,0.1))',
                fontSize: '0.7rem', lineHeight: 1.5,
                maxWidth: '85%', alignSelf: 'flex-end',
              }}>
                I'm craving chocolate 🍫
              </div>
              <div style={{
                padding: '10px 14px', borderRadius: '14px', borderBottomLeftRadius: '4px',
                background: 'rgba(255,255,255,0.06)', fontSize: '0.7rem', lineHeight: 1.5,
                maxWidth: '85%',
              }}>
                Try dark chocolate (70%+) with almonds — satisfies the craving with healthy fats! 🍫✨
              </div>
            </div>
          </PhoneMockup>
        </div>
      </section>

      {/* =========================================
         SECTION 7: TESTIMONIALS
         ========================================= */}
      <section style={{ padding: '80px 20px', maxWidth: '1000px', margin: '0 auto' }}>
        <FadeInSection>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="badge badge-sky" style={{ marginBottom: '12px', display: 'inline-block' }}>
              LOVED BY USERS
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 900 }}>
              Real people, <span className="gradient-text">real results</span>
            </h2>
          </div>
        </FadeInSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {testimonials.map((t, i) => (
            <FadeInSection key={i} delay={i * 0.12}>
              <div style={{
                padding: '28px', borderRadius: '20px',
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{
                    width: '42px', height: '42px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(168,224,99,0.2), rgba(255,179,71,0.15))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem',
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.name}</div>
                    <span className="badge badge-lime" style={{ fontSize: '0.6rem' }}>{t.badge}</span>
                  </div>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.7, fontStyle: 'italic' }}>
                  {t.text}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* =========================================
         SECTION 8: STREAK PREVIEW
         ========================================= */}
      <section style={{ padding: '60px 20px', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <FadeInSection>
          <div style={{
            padding: '40px', borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(255,107,53,0.08), rgba(255,179,71,0.06))',
            border: '1px solid rgba(255,179,71,0.1)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🔥</div>
            <div style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '8px' }}>
              <AnimatedCounter target={12} />-Day Streak
            </div>
            <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: '24px', fontSize: '0.9rem' }}>
              Build habits that stick with gamified tracking
            </p>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              {Array.from({ length: 7 }, (_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 300 }}
                  style={{
                    width: '40px', height: '40px', borderRadius: '12px',
                    background: i < 5 ? 'var(--gradient-lime)' : i === 5 ? 'var(--gradient-yellow)' : 'rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem',
                  }}
                >
                  {i < 5 ? '✅' : i === 5 ? '⚡' : ''}
                </motion.div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* =========================================
         SECTION 9: FINAL CTA
         ========================================= */}
      <section style={{ padding: '120px 20px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', width: '800px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(168,224,99,0.06), transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          filter: 'blur(80px)', pointerEvents: 'none',
        }} />
        <FadeInSection>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{
              fontSize: 'clamp(1.8rem, 5vw, 3.2rem)', fontWeight: 900,
              lineHeight: 1.15, marginBottom: '20px',
            }}>
              Your personal AI<br />nutrition universe<br />
              <span className="gradient-text">starts here.</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '1.1rem', marginBottom: '36px', maxWidth: '480px', margin: '0 auto 36px' }}>
              Join hundreds of users eating smarter with NOURIQ.
            </p>
            <button className="btn btn-primary btn-lg"
              onClick={() => navigate('/login')}
              style={{ fontSize: '1.1rem', padding: '18px 52px' }}>
              Create Your Profile Free →
            </button>
          </div>
        </FadeInSection>
      </section>

      {/* =========================================
         FOOTER
         ========================================= */}
      <footer style={{
        padding: '40px 20px', textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        <span className="gradient-text" style={{ fontSize: '1.3rem', fontWeight: 900 }}>NOURIQ</span>
        <p style={{ color: 'rgba(255,255,255,0.25)', marginTop: '8px', fontSize: '0.8rem' }}>
          Eat Smarter. Live Better. © 2026
        </p>
      </footer>
    </div>
  );
}
