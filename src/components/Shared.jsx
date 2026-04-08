import React from 'react'
import { useApp } from '../context/AppContext'
import {
  LayoutDashboard, Home, Users, BookOpen, Star, BarChart2,
  PlusCircle, MessageSquare, Compass, Search, Map, User,
  Heart, LogOut, Shield, List, Bell, Settings, MapPin
} from 'lucide-react'
import { useState } from 'react'

const NAV = {
  Admin: [
    { sec: 'Overview' }, { key: 'dashboard', label: 'Dashboard', ico: <LayoutDashboard size={16} /> },
    { sec: 'Platform Management' }, { key: 'users', label: 'Manage Users', ico: <Users size={16} /> },
    { key: 'listings', label: 'All Listings', ico: <Home size={16} /> },
    { key: 'bookings', label: 'All Bookings', ico: <BookOpen size={16} /> },
    { key: 'reviews', label: 'Reviews', ico: <Star size={16} /> },
    { key: 'guide-requests', label: 'Guide Approvals', ico: <Shield size={16} /> },
    { key: 'experiences', label: 'Tourist Experiences', ico: <MessageSquare size={16} /> },
    { sec: 'Analytics' }, { key: 'analytics', label: 'Analytics', ico: <BarChart2 size={16} /> },
  ],
  Host: [
    { sec: 'Overview' }, { key: 'dashboard', label: 'Dashboard', ico: <LayoutDashboard size={16} /> },
    { sec: 'My Properties' }, { key: 'my-listings', label: 'My Listings', ico: <Home size={16} /> },
    { key: 'add-listing', label: 'Add Property', ico: <PlusCircle size={16} /> },
    { sec: 'Guests' }, { key: 'bookings', label: 'Bookings', ico: <BookOpen size={16} /> },
    { key: 'reviews', label: 'Guest Reviews', ico: <Star size={16} /> },
    { key: 'messages', label: 'Messages', ico: <MessageSquare size={16} /> },
    { key: 'experiences', label: 'Tourist Experiences', ico: <MessageSquare size={16} /> },
  ],
  Tourist: [
    { sec: 'Explore' }, { key: 'discover', label: 'Discover Stays', ico: <Compass size={16} /> },
    { key: 'search', label: 'Search by Place', ico: <Search size={16} /> },
    { key: 'attractions', label: 'Attractions', ico: <Map size={16} /> },
    { key: 'guides', label: 'Book a Guide', ico: <User size={16} /> },
    { sec: 'My Travel' }, { key: 'bookings', label: 'My Bookings', ico: <BookOpen size={16} /> },
    { key: 'wishlist', label: 'Wishlist', ico: <Heart size={16} /> },
    { sec: 'Community' }, { key: 'experiences', label: 'Share Experience', ico: <MessageSquare size={16} /> },
  ],
  LocalGuide: [
    { sec: 'Overview' }, { key: 'dashboard', label: 'Dashboard', ico: <LayoutDashboard size={16} /> },
    { sec: 'My Content' }, { key: 'insights', label: 'My Insights', ico: <List size={16} /> },
    { key: 'add-insight', label: 'Add Insight', ico: <PlusCircle size={16} /> },
    { key: 'attractions', label: 'Nearby Attractions', ico: <Map size={16} /> },
    { sec: 'Bookings' }, { key: 'guide-bookings', label: 'My Guide Bookings', ico: <BookOpen size={16} /> },
    { sec: 'Community' }, { key: 'reviews', label: 'My Reviews', ico: <Star size={16} /> },
    { key: 'messages', label: 'Messages', ico: <MessageSquare size={16} /> },
    { key: 'experiences', label: 'Tourist Experiences', ico: <MessageSquare size={16} /> },
  ],
}
const RC = { Admin: '#6366F1', Host: '#EA580C', Tourist: '#2563EB', LocalGuide: '#16A34A' }
const RL = { Admin: 'Administrator', Host: 'Homestay Host', Tourist: 'Traveller', LocalGuide: 'Local Guide' }

export function Sidebar({ active, setActive }) {
  const { user, role, logout } = useApp()
  const items = NAV[role] || []
  const ini = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?'
  return (
    <aside className="sidebar">
      <div className="sb-brand">
        <div className="premium-logo" style={{ transform: 'scale(0.8)', transformOrigin: 'left center' }}>
          <Compass size={32} color="#06B6D4" strokeWidth={1.5} />
          <div className="logo-text">
            <span className="logo-stay" style={{ fontSize: '32px' }}>Stay</span>
            <span className="logo-near" style={{ fontSize: '32px', color: '#06B6D4' }}>Heaven</span>
          </div>
        </div>
      </div>
      <nav style={{ flex: 1, overflowY: 'auto', paddingBottom: '8px' }}>
        {items.map((it, i) => {
          if (it.sec) return <div key={i} className="sb-sec">{it.sec}</div>
          return (
            <div key={it.key} className={`sb-item${active === it.key ? ' on' : ''}`} onClick={() => setActive(it.key)}>
              {it.ico}{it.label}
            </div>
          )
        })}
      </nav>
      <div className="sb-foot">
        <div className="sb-user">
          <div className="sb-avatar" style={{ background: RC[role] }}>{ini}</div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div className="sb-uname" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</div>
            <div className="sb-urole">{RL[role]}</div>
          </div>
        </div>
        <div className="sb-item" style={{ marginTop: '6px', borderRadius: '8px' }} onClick={logout}>
          <LogOut size={15} />Sign Out
        </div>
      </div>
    </aside>
  )
}

export function Topbar({ title, sub, children }) {
  return (
    <div className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        {sub && <div className="topbar-sub">{sub}</div>}
      </div>
      <div className="topbar-r">
        {children}
        <button className="icon-btn"><Bell size={16} /></button>
        <button className="icon-btn"><Settings size={16} /></button>
      </div>
    </div>
  )
}

export function Stars({ rating }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill={i <= Math.round(rating) ? '#F59E0B' : '#E2E8F0'}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
      <strong style={{ marginLeft: '4px', fontSize: '12.5px', color: '#334155' }}>{rating}</strong>
    </span>
  )
}

export function PropertyCard({ h, onBook, onView, wishlisted, onWishlist, viewLabel = 'Details' }) {
  return (
    <div className="pcard">
      <div className="pcard-img" style={{ background: h.grad }}>
        <span style={{ fontSize: '52px', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.25))' }}>
          {h.emoji}
        </span>
        <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
          <span className="badge bg-blue" style={{ fontSize: '10px' }}>{h.category}</span>
        </div>
        <div className="flag-chip" style={{ position: 'absolute', bottom: '10px', left: '10px' }}>
          {h.country}
        </div>
        <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '6px', alignItems: 'center' }}>
          {onWishlist && (
            <button onClick={(e) => { e.stopPropagation(); onWishlist(h.id) }} style={{ background: 'rgba(0,0,0,0.35)', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(6px)' }}>
              <Heart size={14} fill={wishlisted ? '#EF4444' : 'none'} color={wishlisted ? '#EF4444' : '#fff'} />
            </button>
          )}
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: h.available ? '#22C55E' : '#EF4444', border: '2px solid white', display: 'block' }} title={h.available ? 'Available' : 'Booked'} />
        </div>
      </div>
      <div className="pcard-body">
        <div className="fbet mb4">
          <div className="pcard-name" style={{ flex: 1, paddingRight: '8px' }}>{h.name}</div>
          <div><span className="pcard-price">{h.currency}{h.price?.toLocaleString()}</span><sup>/night</sup></div>
        </div>
        <div className="pcard-loc"><MapPin size={11} />{h.location}</div>
        <p style={{ fontSize: '12.5px', color: '#94A3B8', lineHeight: '1.5', marginBottom: '10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{h.desc}</p>
        <div className="pcard-meta">
          <Stars rating={h.rating} />
          <span>({h.reviews})</span>
          <span>·</span>
          <span>👤 {h.guests || h.capacity || 2} guests</span>
          <span>·</span>
          <span>🛏 {h.beds || 1} beds</span>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {(h.amenities || ['Wifi']).slice(0, 3).map(a => <span key={a} className="pill">{a}</span>)}
          {(h.amenities?.length > 3) && <span className="pill">+{(h.amenities?.length) - 3}</span>}
        </div>
        {(onBook || onView) && (
          <div className="pcard-foot">
            {onView && <button className="btn btn-ghost btn-sm w100" onClick={() => onView(h)}>{viewLabel}</button>}
            {onBook && <button className="btn btn-orange btn-sm w100" disabled={!h.available} onClick={() => onBook(h)}>{h.available ? 'Book Now' : 'Unavailable'}</button>}
          </div>
        )}
      </div>
    </div>
  )
}

export function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null
  return (
    <div className="overlay afi" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-h">
          <h3>{title}</h3>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <div className="modal-b">{children}</div>
        {footer && <div className="modal-f">{footer}</div>}
      </div>
    </div>
  )
}

export function Alert({ type = 'green', children }) {
  const cls = { green: 'a-green', red: 'a-red', amber: 'a-amber', blue: 'a-blue' }
  return <div className={`alert ${cls[type]}`}>{children}</div>
}

export function CommunityExperiences() {
  const { role, touristExperiences, addExperience } = useApp()
  const [f, setF] = useState({ title: '', location: '', text: '' })
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))
  const submit = () => {
    if (!f.title || !f.text) return;
    addExperience(f);
    setF({ title: '', location: '', text: '' });
  }

  return (
    <>
      <Topbar title="Community Experiences" sub="Stories and feedback from travellers worldwide" />
      <div className="page afu">
        {role === 'Tourist' && (
          <div className="card card-p mb24">
            <h3 style={{ marginBottom: '12px', fontSize: '16px' }}>Share Your Experience 🌍</h3>
            <div className="row-2 mb12">
              <div className="fgrp"><input value={f.title} onChange={e => set('title', e.target.value)} placeholder="Experience Title (e.g. A Magical Night in Kyoto)" /></div>
              <div className="fgrp"><input value={f.location} onChange={e => set('location', e.target.value)} placeholder="Location / City" /></div>
            </div>
            <div className="fgrp mb12"><textarea rows={3} value={f.text} onChange={e => set('text', e.target.value)} placeholder="Tell the community about your travel experience, local guides, and homestays..." /></div>
            <div style={{ textAlign: 'right' }}>
              <button className="btn btn-orange" onClick={submit} disabled={!f.title || !f.text}>Post Experience</button>
            </div>
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {touristExperiences.map(e => (
            <div key={e.id} className="card card-p">
              <div className="fbet mb4">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '13px' }}>
                    {e.tourist.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '15px' }}>{e.title}</div>
                    <div style={{ fontSize: '12.5px', color: '#64748B' }}>By <strong>{e.tourist}</strong> {e.location && `· ${e.location}`}</div>
                  </div>
                </div>
                <div style={{ fontSize: '12px', color: '#94A3B8' }}>{e.date}</div>
              </div>
              <p style={{ marginTop: '12px', fontSize: '14px', lineHeight: '1.6', color: '#334155' }}>{e.text}</p>
            </div>
          ))}
          {touristExperiences.length === 0 && (
            <div className="empty">
              <div className="empty-ico">✍️</div>
              <h3>No experiences shared yet</h3>
              <p>Be the first to share your travel story with the community!</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
