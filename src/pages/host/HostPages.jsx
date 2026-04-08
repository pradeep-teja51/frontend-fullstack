import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Topbar, Stars, Alert, Modal, PropertyCard, CommunityExperiences } from '../../components/Shared'
import { TrendingUp, PlusCircle, Check, Send, MapPin } from 'lucide-react'

export default function HostPages({ page, setPage }) {
  if (page === 'dashboard') return <HostHome setPage={setPage} />
  if (page === 'my-listings') return <MyListings setPage={setPage} />
  if (page === 'add-listing') return <AddListing />
  if (page === 'bookings') return <HostBookings />
  if (page === 'reviews') return <HostReviews />
  if (page === 'messages') return <HostMessages />
  if (page === 'experiences') return <CommunityExperiences />
  return <HostHome setPage={setPage} />
}

function HostHome({ setPage }) {
  const { listings, bookings, user } = useApp()
  const mine = listings.filter(l => l.host === user?.name)
  const myBookings = bookings.filter(b => mine.some(l => l.name === b.homestay))
  return (
    <>
      <Topbar title="Host Dashboard" sub={`Welcome back, ${user?.name?.split(' ')[0]}!`}>
        <button onClick={() => setPage('add-listing')} className="btn btn-orange btn-sm"><PlusCircle size={14} />Add Property</button>
      </Topbar>
      <div className="page afu">
        <div className="stats-row">
          {[
            { lbl: 'My Properties', val: mine.length, color: '#EA580C' },
            { lbl: 'Total Bookings', val: myBookings.length, color: '#2563EB' },
            { lbl: 'Pending Approval', val: myBookings.filter(b => b.status === 'pending').length, color: '#D97706' },
            { lbl: 'Est. Revenue', val: '₹94K', color: '#16A34A' },
          ].map(s => (
            <div key={s.lbl} className="stat-card">
              <div className="stat-stripe" style={{ background: s.color }} />
              <div className="stat-lbl">{s.lbl}</div>
              <div className="stat-val">{s.val}</div>
            </div>
          ))}
        </div>

        <div className="g2">
          <div>
            <div className="sh"><div className="sh-title">My Properties</div></div>
            {mine.length > 0 ? mine.map(h => (
              <PropertyCard key={h.id} h={h} showActions={false} />
            )) : (
              <div className="card card-p empty">
                <div className="empty-ico">🏡</div>
                <h3>No listings yet</h3>
                <p>Add your first property to start receiving bookings.</p>
                <button onClick={() => setPage('add-listing')} className="btn btn-orange">+ Add Property</button>
              </div>
            )}
          </div>
          <div>
            <div className="sh"><div className="sh-title">Recent Bookings</div></div>
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>Guest</th><th>Dates</th><th>Status</th><th>Amount</th><th>Action</th></tr></thead>
                <tbody>
                  {bookings.slice(0, 5).map(b => (
                    <tr key={b.id}>
                      <td><strong>{b.tourist}</strong></td>
                      <td style={{ fontSize: '12px' }}>{b.checkIn} → {b.checkOut}</td>
                      <td><span className={`badge ${b.status === 'confirmed' ? 'bg-green' : b.status === 'pending' ? 'bg-amber' : 'bg-blue'}`}>{b.status}</span></td>
                      <td><strong style={{ color: '#EA580C' }}>{b.total}</strong></td>
                      <td>
                        {b.status === 'pending' && (
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button className="btn btn-sm btn-green" style={{ padding: '3px 8px', fontSize: '11px' }}>✓</button>
                            <button className="btn btn-sm btn-red" style={{ padding: '3px 8px', fontSize: '11px' }}>✗</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function MyListings({ setPage }) {
  const { listings, user, removeListing } = useApp()
  const mine = listings.filter(l => l.host === user?.name)
  return (
    <>
      <Topbar title="My Listings" sub={`${mine.length} active properties`}>
        <button onClick={() => setPage('add-listing')} className="btn btn-orange btn-sm"><PlusCircle size={14} />Add New</button>
      </Topbar>
      <div className="page afu">
        <div className="g3">
          {mine.map(h => <PropertyCard key={h.id} h={h} />)}
          <div onClick={() => setPage('add-listing')} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '280px', border: '2px dashed #E2E8F0', background: 'transparent', cursor: 'pointer' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '36px', marginBottom: '10px' }}>➕</div>
              <div style={{ fontWeight: '700', color: '#94A3B8', marginBottom: '6px' }}>Add a Property</div>
              <p style={{ fontSize: '12.5px', color: '#CBD5E1' }}>List any place in the world</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function AddListing() {
  const { addListing, user } = useApp()
  const [f, setF] = useState({ name: '', location: '', country: '', continent: 'Asia', price: '', currency: '$', category: 'Heritage', guests: '', beds: '', desc: '', amenities: '' })
  const [done, setDone] = useState(false)
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))

  const submit = () => {
    if (!f.name || !f.location || !f.price) return
    addListing({
      ...f, host: user?.name, hostId: user?.id || 99,
      price: parseInt(f.price), guests: parseInt(f.guests) || 4,
      beds: parseInt(f.beds) || 2, rating: 0, reviews: 0,
      available: true, emoji: '🏡',
      grad: 'linear-gradient(135deg,#1B4D3E,#2E7D5A)',
      amenities: f.amenities.split(',').map(a => a.trim()).filter(Boolean),
    })
    setDone(true)
    setF({ name: '', location: '', country: '', continent: 'Asia', price: '', currency: '$', category: 'Heritage', guests: '', beds: '', desc: '', amenities: '' })
    setTimeout(() => setDone(false), 4000)
  }

  return (
    <>
      <Topbar title="Add New Property" sub="List your homestay anywhere in the world" />
      <div className="page afu" style={{ maxWidth: '760px' }}>
        {done && <Alert type="green"><Check size={15} />Listing published successfully!</Alert>}
        <div className="card card-p">
          <div className="row-2 mb16">
            <div className="fgrp"><label>Property Name *</label><input value={f.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Nilgiri Heritage Cottage" /></div>
            <div className="fgrp"><label>Category</label>
              <select value={f.category} onChange={e => set('category', e.target.value)}>
                {['Heritage', 'Nature', 'Cultural', 'Waterfront', 'Mountain', 'Wildlife', 'Luxury', 'Adventure', 'Unique'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="row-2 mb16">
            <div className="fgrp"><label>Full Location / Address *</label><input value={f.location} onChange={e => set('location', e.target.value)} placeholder="City, Region, Country" /></div>
            <div className="fgrp"><label>Country *</label><input value={f.country} onChange={e => set('country', e.target.value)} placeholder="e.g. India, Japan, Brazil…" /></div>
          </div>
          <div className="row-3 mb16">
            <div className="fgrp"><label>Continent</label>
              <select value={f.continent} onChange={e => set('continent', e.target.value)}>
                {['Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="fgrp"><label>Currency</label>
              <select value={f.currency} onChange={e => set('currency', e.target.value)}>
                {['$', '€', '£', '₹', '¥', '₩', '₩', 'A$', 'NZ$', 'R', 'kr'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="fgrp"><label>Price per Night *</label><input type="number" value={f.price} onChange={e => set('price', e.target.value)} placeholder="e.g. 150" /></div>
          </div>
          <div className="row-2 mb16">
            <div className="fgrp"><label>Max Guests</label><input type="number" value={f.guests} onChange={e => set('guests', e.target.value)} placeholder="4" /></div>
            <div className="fgrp"><label>Bedrooms</label><input type="number" value={f.beds} onChange={e => set('beds', e.target.value)} placeholder="2" /></div>
          </div>
          <div className="fgrp mb16"><label>Amenities (comma-separated)</label><input value={f.amenities} onChange={e => set('amenities', e.target.value)} placeholder="WiFi, Breakfast, Pool, Parking, AC…" /></div>
          <div className="fgrp mb24"><label>Description</label><textarea rows={4} value={f.desc} onChange={e => set('desc', e.target.value)} placeholder="Describe your property — what makes it special, what guests will experience…" /></div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button className="btn btn-ghost">Save Draft</button>
            <button className="btn btn-orange" onClick={submit}>Publish Listing</button>
          </div>
        </div>
      </div>
    </>
  )
}

function HostBookings() {
  const { bookings, updateBooking } = useApp()
  return (
    <>
      <Topbar title="Bookings" sub="Manage guest reservations" />
      <div className="page afu">
        <div className="stats-row" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          {[
            { lbl: 'Confirmed', val: bookings.filter(b => b.status === 'confirmed').length, color: '#16A34A' },
            { lbl: 'Pending', val: bookings.filter(b => b.status === 'pending').length, color: '#D97706' },
            { lbl: 'Completed', val: bookings.filter(b => b.status === 'completed').length, color: '#2563EB' },
          ].map(s => (
            <div key={s.lbl} className="stat-card">
              <div className="stat-stripe" style={{ background: s.color }} />
              <div className="stat-lbl">{s.lbl}</div>
              <div className="stat-val">{s.val}</div>
            </div>
          ))}
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>ID</th><th>Guest</th><th>Property</th><th>Check-in</th><th>Check-out</th><th>Guests</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '11px', color: '#94A3B8' }}>{b.id}</td>
                  <td><strong>{b.tourist}</strong></td>
                  <td style={{ fontSize: '12.5px', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.homestay}</td>
                  <td style={{ fontSize: '12.5px' }}>{b.checkIn}</td>
                  <td style={{ fontSize: '12.5px' }}>{b.checkOut}</td>
                  <td>{b.guests}</td>
                  <td><strong style={{ color: '#EA580C' }}>{b.total}</strong></td>
                  <td><span className={`badge ${b.status === 'confirmed' ? 'bg-green' : b.status === 'pending' ? 'bg-amber' : 'bg-blue'}`}>{b.status}</span></td>
                  <td>
                    {b.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button className="btn btn-green btn-sm" style={{ padding: '4px 10px', fontSize: '11.5px' }} onClick={() => updateBooking(b.id, 'confirmed')}>Accept</button>
                        <button className="btn btn-red btn-sm" style={{ padding: '4px 10px', fontSize: '11.5px' }} onClick={() => updateBooking(b.id, 'rejected')}>Decline</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function HostReviews() {
  const { globalReviews, listings, user } = useApp()
  const mine = listings.filter(l => l.host === user?.name)
  const myReviews = globalReviews.filter(r => r.type === 'stay' && mine.some(m => m.name === r.targetName))

  return (
    <>
      <Topbar title="Guest Reviews" sub="Feedback from your guests" />
      <div className="page afu">
        <div style={{ display: 'flex', gap: '20px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div className="card card-p" style={{ textAlign: 'center', minWidth: '160px' }}>
            <div style={{ fontSize: '48px', fontWeight: '800', color: '#0F172A', lineHeight: '1', fontFamily: "'Playfair Display',serif" }}>4.9</div>
            <Stars rating={4.9} />
            <div style={{ fontSize: '12.5px', color: '#94A3B8', marginTop: '6px' }}>Based on {myReviews.length} reviews</div>
          </div>
          <div style={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map(r => (
              <div key={r} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <Stars rating={r} />
                <div className="prog-bar" style={{ flex: 1 }}>
                  <div className="prog-fill" style={{ width: `${[72, 20, 5, 2, 1][5 - r]}%`, background: '#F59E0B' }} />
                </div>
                <span style={{ fontSize: '12px', color: '#94A3B8', width: '28px' }}>{[72, 20, 5, 2, 1][5 - r]}%</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {myReviews.map((r, i) => (
            <div key={i} className="card card-p" style={{ display: 'flex', gap: '12px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '12px', flexShrink: 0 }}>{r.tourist?.substring(0, 2).toUpperCase()}</div>
              <div style={{ flex: 1 }}>
                <div className="fbet mb4"><strong>{r.tourist}</strong><span style={{ fontSize: '11.5px', color: '#94A3B8' }}>{r.date}</span></div>
                <Stars rating={r.rating || 5} />
                <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.6', marginTop: '6px' }}>{r.text}</p>
              </div>
            </div>
          ))}
          {myReviews.length === 0 && <div className="empty"><h3>No reviews yet</h3><p>Your property hasn't been reviewed yet.</p></div>}
        </div>
      </div>
    </>
  )
}

function HostMessages() {
  const [active, setActive] = useState(0)
  const [msg, setMsg] = useState('')
  const convos = [
    { name: 'Arjun Mehta', last: 'What time is check-in?', time: '2h ago', unread: 2 },
    { name: 'Sarah Johnson', last: 'Is parking available?', time: '5h ago', unread: 0 },
    { name: 'Emma Clarke', last: 'Thank you for the stay!', time: '1d ago', unread: 0 },
  ]
  return (
    <>
      <Topbar title="Messages" sub="Communicate with your guests" />
      <div className="page afu">
        <div style={{ display: 'flex', background: '#fff', borderRadius: '16px', border: '1px solid #E2E8F0', overflow: 'hidden', height: '520px' }}>
          <div style={{ width: '240px', borderRight: '1px solid #E2E8F0', overflowY: 'auto' }}>
            {convos.map((c, i) => (
              <div key={i} onClick={() => setActive(i)} style={{ padding: '14px 16px', cursor: 'pointer', background: active === i ? '#EFF6FF' : 'transparent', borderLeft: active === i ? '3px solid #2563EB' : '3px solid transparent', borderBottom: '1px solid #E2E8F0' }}>
                <div className="fbet mb4">
                  <strong style={{ fontSize: '13px' }}>{c.name}</strong>
                  <span style={{ fontSize: '10.5px', color: '#94A3B8' }}>{c.time}</span>
                </div>
                <div className="fbet">
                  <span style={{ fontSize: '12px', color: '#94A3B8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{c.last}</span>
                  {c.unread > 0 && <span style={{ background: '#2563EB', color: '#fff', borderRadius: '999px', padding: '1px 7px', fontSize: '10px', fontWeight: '700', marginLeft: '6px' }}>{c.unread}</span>}
                </div>
              </div>
            ))}
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid #E2E8F0', fontWeight: '700', fontSize: '14px' }}>{convos[active].name}</div>
            <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto' }}>
              <div className="chat-l">Hey! What time is check-in exactly?</div>
              <div className="chat-r">Check-in is from 2 PM onwards! Early check-in can be arranged 😊</div>
              <div className="chat-l">Perfect, we'll arrive around 3 PM. Can you recommend a good local restaurant?</div>
            </div>
            <div style={{ padding: '12px 16px', borderTop: '1px solid #E2E8F0', display: 'flex', gap: '10px' }}>
              <input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Type a message…" style={{ flex: 1, fontSize: '13.5px' }} onKeyDown={e => e.key === 'Enter' && setMsg('')} />
              <button className="btn btn-orange btn-sm" onClick={() => setMsg('')}><Send size={14} />Send</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
