// ========================================
// NOURIQ — Login Page (Stytch-style Auth)
// ========================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState(null);

  const handleMagicLink = async () => {
    if (!email || !email.includes('@')) {
      setToast({ type: 'error', msg: 'Please enter a valid email' });
      setTimeout(() => setToast(null), 3000);
      return;
    }
    setLoading(true);
    // Simulate Stytch magic link
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setToast({ type: 'success', msg: 'Magic link sent! ✨' });
      setTimeout(() => setToast(null), 3000);
      // Auto-login for demo
      setTimeout(() => {
        localStorage.setItem('nouriq_auth', 'true');
        navigate('/profiles');
      }, 1500);
    }, 1200);
  };

  const handleGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('nouriq_auth', 'true');
      setToast({ type: 'success', msg: 'Welcome to NOURIQ! 🌿' });
      setTimeout(() => {
        setLoading(false);
        navigate('/profiles');
      }, 800);
    }, 1000);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--dark-bg)', position: 'relative', overflow: 'hidden', padding: '20px',
    }}>
      {/* Floating Blobs */}
      <div style={{
        position: 'absolute', top: '-20%', left: '-10%', width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(168,224,99,0.15) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(60px)', animation: 'blob-float 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '-20%', right: '-10%', width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(255,107,157,0.12) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(60px)', animation: 'blob-float 10s ease-in-out infinite reverse',
      }} />
      <div style={{
        position: 'absolute', top: '30%', left: '50%', width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(162,155,254,0.08) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)', transform: 'translateX(-50%)',
        animation: 'blob-float 12s ease-in-out infinite',
      }} />

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? '✅' : '⚠️'} {toast.msg}
        </div>
      )}

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="card"
        style={{
          maxWidth: '440px', width: '100%', padding: '40px',
          background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px',
          position: 'relative', zIndex: 10,
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>
            <span className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 800 }}>NOURIQ</span> 🌿
          </div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px' }}>
            Your nutrition universe awaits
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
            Sign in to continue your health journey
          </p>
        </div>

        {/* Google Button */}
        <button
          className="btn btn-secondary btn-full"
          onClick={handleGoogle}
          disabled={loading}
          style={{ marginBottom: '20px', padding: '14px', fontSize: '1rem', gap: '10px' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>or</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
        </div>

        {/* Email Input */}
        <input
          className="input"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleMagicLink()}
          style={{ marginBottom: '16px' }}
        />

        {/* Magic Link Button */}
        <button
          className="btn btn-primary btn-full"
          onClick={handleMagicLink}
          disabled={loading || sent}
          style={{ padding: '14px', fontSize: '1rem' }}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin-slow 0.6s linear infinite' }} />
              Sending...
            </span>
          ) : sent ? '✅ Check your email!' : 'Send Magic Link ✨'}
        </button>

        <p style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
          By signing in, you agree to NOURIQ's wellness terms
        </p>
      </motion.div>
    </div>
  );
}
