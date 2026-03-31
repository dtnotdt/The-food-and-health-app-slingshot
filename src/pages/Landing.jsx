// ========================================
// NOURIQ — 3D Hero Landing Page
// ========================================

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';

// ---- 3D Food Objects ----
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
  const { viewport } = useThree();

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

// ---- Section Animations ----
function FadeInSection({ children, delay = 0, className = '' }) {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ---- Particle System ----
function NutrientParticles() {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: ['🍎', '🥑', '🥕', '🍋', '🥦', '💧', '🌿', '✨'][i % 8],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${6 + Math.random() * 8}s`,
      size: `${12 + Math.random() * 14}px`,
      dx: `${-100 + Math.random() * 200}px`,
      dy: `${-300 - Math.random() * 200}px`,
    }));
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            bottom: '-20px',
            left: p.left,
            fontSize: p.size,
            animation: `particle-drift ${p.duration} ${p.delay} infinite ease-out`,
            '--dx': p.dx,
            '--dy': p.dy,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}

// ---- Landing Page ----
export default function Landing() {
  const navigate = useNavigate();

  const painPoints = [
    { icon: '🎯', text: 'Generic advice that ignores your body' },
    { icon: '💊', text: 'No understanding of your health conditions' },
    { icon: '💰', text: "Apps that don't know your budget or lifestyle" },
    { icon: '😐', text: 'Boring trackers with zero emotional design' },
  ];

  const features = [
    { emoji: '🧠', title: 'What Should I Eat Right Now?', desc: 'Contextual AI that understands your moment' },
    { emoji: '🔥', title: 'Streak System', desc: 'Duolingo-style habit building engine' },
    { emoji: '💊', title: 'Disease-Aware Mode', desc: 'PCOS, Diabetes, Thyroid & 20+ conditions' },
    { emoji: '🏠', title: 'Hostel Survival Mode', desc: 'Mess & canteen food optimizer' },
    { emoji: '👨‍👩‍👧', title: 'Family Profiles', desc: 'Netflix-style profile switching' },
    { emoji: '🤖', title: 'Ask NOURIQ', desc: 'Your personal AI nutrition coach' },
  ];

  const pills = ['Disease-aware', 'Budget-smart', 'Family-ready', 'Craving-intelligent', 'Indian food native', '3D beautiful'];

  return (
    <div style={{ background: 'var(--dark-bg)', minHeight: '100vh' }}>
      {/* HERO SECTION */}
      <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        <NutrientParticles />
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }} style={{ background: 'transparent' }}>
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </Canvas>
        </div>
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '20px',
        }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ marginBottom: '8px', fontSize: '0.9rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
              🌿 AI-Powered Nutrition Intelligence
            </div>
            <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>
              <span className="gradient-text">What if your food app</span><br />
              <span className="gradient-text">actually understood you?</span>
            </h1>
            <p style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', color: 'rgba(255,255,255,0.6)', maxWidth: '500px', margin: '0 auto 32px', fontWeight: 300 }}>
              Smarter meals. Better habits. Healthier life.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
              Start Your Journey →
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => document.getElementById('problem-section')?.scrollIntoView({ behavior: 'smooth' })}>
              Watch how it works ↓
            </button>
          </motion.div>
        </div>
        {/* Bottom gradient fade */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px', background: 'linear-gradient(transparent, var(--dark-bg))', zIndex: 3 }} />
      </section>

      {/* PROBLEM SECTION */}
      <section id="problem-section" style={{ padding: '100px 20px', maxWidth: '1100px', margin: '0 auto' }}>
        <FadeInSection>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 800, textAlign: 'center', marginBottom: '48px' }}>
            Why do people <span className="gradient-text">struggle</span> with healthy eating?
          </h2>
        </FadeInSection>
        <div className="grid grid-2" style={{ gap: '20px' }}>
          {painPoints.map((p, i) => (
            <FadeInSection key={i} delay={i * 0.1}>
              <div className="card card-glow-berry" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '2rem' }}>{p.icon}</span>
                <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.8)', fontWeight: 400 }}>{p.text}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* SOLUTION SECTION */}
      <section style={{ padding: '80px 20px', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        <FadeInSection>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '32px' }}>
            <span className="gradient-text">NOURIQ</span> is different.
          </h2>
        </FadeInSection>
        <FadeInSection delay={0.2}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginBottom: '40px' }}>
            {pills.map((pill, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="badge badge-lime"
                style={{ padding: '8px 20px', fontSize: '0.9rem', borderRadius: '999px' }}
              >
                {pill}
              </motion.span>
            ))}
          </div>
        </FadeInSection>
        <FadeInSection delay={0.3}>
          <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[{ num: '20+', label: 'Health Conditions' }, { num: '50+', label: 'Meal Types' }, { num: '6', label: 'Family Profiles' }].map((s, i) => (
              <div key={i}>
                <div className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800 }}>{s.num}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* FEATURE SHOWCASE */}
      <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <FadeInSection>
          <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, textAlign: 'center', marginBottom: '48px' }}>
            Everything you need for <span className="gradient-text">smarter nutrition</span>
          </h2>
        </FadeInSection>
        <div className="grid grid-3" style={{ gap: '20px' }}>
          {features.map((f, i) => (
            <FadeInSection key={i} delay={i * 0.08}>
              <div className="card card-glow-lime" style={{ textAlign: 'center', padding: '32px 24px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{f.emoji}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>{f.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>{f.desc}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* STREAK PREVIEW */}
      <section style={{ padding: '80px 20px', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <FadeInSection>
          <div className="card" style={{ padding: '40px', background: 'linear-gradient(135deg, rgba(255,107,53,0.1), rgba(255,179,71,0.08))' }}>
            <div style={{ fontSize: '3rem', marginBottom: '8px' }}>🔥</div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}
            >
              12-Day Healthy Eating Streak
            </motion.div>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>Build habits that stick with gamified tracking</p>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: i < 5 ? 'var(--gradient-lime)' : i === 5 ? 'var(--gradient-yellow)' : 'rgba(255,255,255,0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem',
                }}>
                  {i < 5 ? '✅' : i === 5 ? '⚡' : ''}
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: '100px 20px', textAlign: 'center' }}>
        <FadeInSection>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '16px' }}>
            Your personal AI nutrition universe
          </h2>
          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', fontWeight: 800 }}>
            <span className="gradient-text">starts here.</span>
          </p>
          <div style={{ marginTop: '32px' }}>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
              Create Your Profile Free →
            </button>
          </div>
        </FadeInSection>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <span className="gradient-text" style={{ fontSize: '1.2rem', fontWeight: 800 }}>NOURIQ</span>
        <p style={{ color: 'rgba(255,255,255,0.3)', marginTop: '8px', fontSize: '0.85rem' }}>Eat Smarter. Live Better. © 2026</p>
      </footer>
    </div>
  );
}
