import { Search } from 'lucide-react'
import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Shield, Home, Compass, BookOpen, ArrowRight, Globe, Star, MapPin, Check, Users, Map } from 'lucide-react'
import { loginUser } from "../api";
import Signup from "../Signup";

const ROLES = [
  { key: 'Admin', label: 'Administrator', sub: 'Manage platform, approve guides & oversee all content', ico: <Shield size={19} />, color: '#6366F1' },
  { key: 'Host', label: 'Homestay Host', sub: 'List your property worldwide & manage bookings', ico: <Home size={19} />, color: '#EA580C' },
  { key: 'Tourist', label: 'Traveller', sub: 'Search any place in the world & book stays + guides', ico: <Compass size={19} />, color: '#2563EB' },
  { key: 'LocalGuide', label: 'Local Guide', sub: 'Share local insights & offer guided tours', ico: <BookOpen size={19} />, color: '#16A34A' },
]

const DEMO = {
  Admin: { name: 'Admin Master', email: 'admin@staynearby.com' },
  Host: { name: 'Primary Host', email: 'host@staynearby.com' },
  Tourist: { name: 'Sarah Johnson', email: 'sarah@gmail.com' },
  LocalGuide: { name: 'Ravi Kumar', email: 'ravi@gmail.com' },
}

const HIGHLIGHTS = [
  { emoji: '🏛️', place: 'Santorini, Greece', price: '$320' },
  { emoji: '🦁', place: 'Serengeti, Tanzania', price: '$380' },
  { emoji: '🏯', place: 'Kyoto, Japan', price: '$95' },
  { emoji: '🌿', place: 'Bali, Indonesia', price: '$55' },
]

function AnimatedBackground() {
  return (
    <div className="aurora-bg">
      <div className="noise-overlay" />
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${100 + Math.random() * 20}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${12 + Math.random() * 15}s`
          }} />
        ))}
      </div>
    </div>
  )
}

export default function LandingPage() {
  const { login, loginWithCredentials, registerUser, addGuideRequest } = useApp()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Signup specific
  const [name, setName] = useState('')
  const [role, setRole] = useState('Tourist') // Tourist or LocalGuide
  const [location, setLocation] = useState('')
  const [specialties, setSpecialties] = useState('')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [scanningFingerprint, setScanningFingerprint] = useState(false)

  const handleAuth = async (e) => {
    e?.preventDefault()
    setError('')
    setSuccess('')

    // ATTEMPT BACKEND SYNC (Fails silently if backend is offline)
    try {
      if (email && password) {
        if (!isLogin && name) {
          const res = await fetch("http://localhost:8080/api/users/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
          if (res.ok) {
             console.log("Successfully pushed to MySQL");
          } else {
             console.error("Backend rejected the signup:", await res.text());
          }
        } else if (isLogin) {
          await fetch("http://localhost:8080/api/users/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
        }
      }
    } catch (err) {
      console.error("Browser failed to reach backend:", err);
    }

    if (isLogin) {
      if (email === 'admin@staynearby.com' && password === 'admin') { 
        setScanningFingerprint(true)
        setTimeout(() => {
          setScanningFingerprint(false)
          login('Admin', DEMO.Admin)
        }, 1500)
        return 
      }
      if (email === 'host@staynearby.com' && password === 'host') { login('Host', DEMO.Host); return }

      const successLogin = loginWithCredentials(email, password)
      if (!successLogin) {
        setError('Invalid credentials.')
      }
    } else {
      if (!name || !email || !password) {
        setError('Please fill in all required fields.')
        return
      }

      const newUser = registerUser({ name, email, password, role, country: 'Global' })

      if (role === 'LocalGuide') {
        addGuideRequest({
          name, email, location: location || 'Not Specified',
          specialties: specialties || 'General Tourism',
          experience: 'New', status: 'pending'
        })
        setSuccess('Account created! Your Local Guide application has been sent to the Admin. Please log in.')
      } else {
        setSuccess('Account created successfully! Please log in.')
      }
      setIsLogin(true)
      setPassword('')
    }
  }

  return (
    <div className="landing">
      {/* ── Left hero ── */}
      <div style={{ flex: 1, padding: '48px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', zIndex: 1 }}>
        <AnimatedBackground />

        <div className="premium-logo" style={{ position: 'absolute', top: '48px', left: '48px' }}>
          <Compass size={32} color="#06B6D4" strokeWidth={1.5} />
          <div className="logo-text">
            <span className="logo-stay" style={{ fontSize: '32px', color: '#000' }}>Stay</span>
            <span className="logo-near" style={{ fontSize: '32px', color: '#06B6D4' }}>Heaven</span>
          </div>
        </div>

        <div className="afu" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: '999px', padding: '5px 14px', marginBottom: '22px', width: 'fit-content' }}>
            <span style={{ fontSize: '14px', color: '#06B6D4' }}>🍃</span>
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#000', letterSpacing: '0.5px' }}>Immersive Travel Experiences</span>
          </div>
          <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: '64px', fontWeight: '600', color: '#000000', lineHeight: '1.15', marginBottom: '18px', letterSpacing: '-1px' }}>
            Live the place,<br /><em style={{ color: '#000000', fontStyle: 'italic' }}>not just visit.</em>
          </h2>
          <p style={{ fontSize: '17px', color: '#475569', lineHeight: '1.7', maxWidth: '420px', marginBottom: '36px' }}>
            Unlock handpicked premium homestays and connect with the finest local guides around the world.
          </p>
        </div>
      </div>

      {/* ── Right login ── */}
      <div style={{ 
        width: '450px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px', 
        background: 'transparent', overflowY: 'auto', zIndex: 10, position: 'relative' 
      }}>
        <div className="afu" style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '24px', padding: '32px', boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}>
          <h3 style={{ fontSize: '26px', fontWeight: '600', color: 'var(--dark)', marginBottom: '6px', fontFamily: 'Playfair Display, serif' }}>{isLogin ? 'Welcome back' : 'Create an Account'}</h3>
          <p style={{ fontSize: '14px', color: 'var(--muted)', margin: '0 0 28px 0' }}>{isLogin ? 'Enter your details to access your dashboard.' : 'Sign up to start booking or guiding.'}</p>

          {error && <div style={{ padding: '12px', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' }}>{error}</div>}
          {success && <div style={{ padding: '12px', background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#16A34A', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' }}>{success}</div>}

          <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {!isLogin && (
              <div className="fgrp">
                <label style={{ color: 'var(--slate)' }}>Full Name *</label>
                <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" style={{ background: '#fff', border: '1px solid var(--border)', color: 'var(--dark)' }} />
              </div>
            )}

            <div className="fgrp">
              <label style={{ color: 'var(--slate)' }}>Email Address *</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" style={{ background: '#fff', border: '1px solid var(--border)', color: 'var(--dark)' }} />
            </div>

            <div className="fgrp">
              <label style={{ color: 'var(--slate)' }}>Password *</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ background: '#fff', border: '1px solid var(--border)', color: 'var(--dark)' }} />
            </div>

            {!isLogin && (
              <>
                <div className="fgrp">
                  <label style={{ color: 'var(--slate)' }}>I want to join as a: *</label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <div onClick={() => setRole('Tourist')} style={{ flex: 1, padding: '12px', border: `2px solid ${role === 'Tourist' ? 'var(--orange)' : 'var(--border)'}`, background: role === 'Tourist' ? 'rgba(6,182,212,0.1)' : '#fff', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}>
                      <Compass size={20} color={role === 'Tourist' ? 'var(--orange)' : 'var(--muted)'} style={{ margin: '0 auto 6px' }} />
                      <div style={{ fontSize: '13px', fontWeight: '600', color: role === 'Tourist' ? 'var(--orange)' : 'var(--slate)' }}>Traveller</div>
                    </div>
                    <div onClick={() => setRole('LocalGuide')} style={{ flex: 1, padding: '12px', border: `2px solid ${role === 'LocalGuide' ? 'var(--orange)' : 'var(--border)'}`, background: role === 'LocalGuide' ? 'rgba(6,182,212,0.1)' : '#fff', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}>
                      <BookOpen size={20} color={role === 'LocalGuide' ? 'var(--orange)' : 'var(--muted)'} style={{ margin: '0 auto 6px' }} />
                      <div style={{ fontSize: '13px', fontWeight: '600', color: role === 'LocalGuide' ? 'var(--orange)' : 'var(--slate)' }}>Local Guide</div>
                    </div>
                  </div>
                </div>

                {role === 'LocalGuide' && (
                  <>
                    <div className="fgrp">
                      <label style={{ color: 'var(--slate)' }}>Guide Location *</label>
                      <input type="text" required value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Kyoto, Japan" style={{ background: '#fff', border: '1px solid var(--border)', color: 'var(--dark)' }} />
                    </div>
                    <div className="fgrp">
                      <label style={{ color: 'var(--slate)' }}>Your Specialties</label>
                      <input type="text" value={specialties} onChange={e => setSpecialties(e.target.value)} placeholder="e.g. History, Food" style={{ background: '#fff', border: '1px solid var(--border)', color: 'var(--dark)' }} />
                    </div>
                  </>
                )}
              </>
            )}

            <button type="submit" disabled={scanningFingerprint} className="btn" style={{ background: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)', color: '#fff', padding: '14px', marginTop: '10px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '15px', fontWeight: '800', border: 'none', boxShadow: '0 4px 15px rgba(6, 182, 212, 0.4)' }}>
              {scanningFingerprint ? 'Scanning Fingerprint...' : (isLogin ? 'Log In' : 'Sign Up')} {!scanningFingerprint && <ArrowRight size={18} />}
            </button>
            {isLogin && email === 'admin@staynearby.com' && (
              <div 
                onClick={() => {
                  if (password === 'admin') {
                    handleAuth()
                  } else {
                    setError('Enter admin password to enable fingerprint scan');
                  }
                }}
                style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--dark)', padding: '14px', borderRadius: '8px', textAlign: 'center', cursor: 'pointer', marginTop: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
              >
                <div style={{ fontSize: '28px' }}>👆</div>
                <div style={{ fontSize: '13px', fontWeight: '600' }}>{scanningFingerprint ? 'Authenticating...' : 'Tap for Fingerprint Auth'}</div>
              </div>
            )}
          </form>

          <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: 'var(--muted)' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span style={{ color: 'var(--orange)', fontWeight: '600', cursor: 'pointer' }} onClick={() => { setIsLogin(!isLogin); setError(''); setSuccess(''); }}>
              {isLogin ? 'Sign up here' : 'Log in here'}
            </span>
          </div>

          {isLogin && (
            <div style={{ textAlign: 'center', marginTop: '20px', padding: '14px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '12px' }}>
              <div style={{ fontSize: '11.5px', color: 'var(--slate)', marginBottom: '10px', fontWeight: '600' }}>Single Credentials Fast Fill</div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', padding: '7px 14px', background: '#fff', border: '1px solid var(--border)', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', color: 'var(--dark)' }} onClick={() => { setEmail('admin@staynearby.com'); setPassword('admin') }}>Admin</span>
                <span style={{ fontSize: '12px', padding: '7px 14px', background: '#fff', border: '1px solid var(--border)', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', color: 'var(--dark)' }} onClick={() => { setEmail('host@staynearby.com'); setPassword('host') }}>Primary Host</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}