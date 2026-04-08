import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Topbar, Stars, Alert, Modal, CommunityExperiences } from '../../components/Shared'
import { PlusCircle, Check, Eye, ThumbsUp, MapPin, Clock, Send, Shield, AlertCircle } from 'lucide-react'

export default function GuidePages({ page }) {
  if (page === 'dashboard') return <GuideDashboard />
  if (page === 'insights') return <MyInsights />
  if (page === 'add-insight') return <AddInsight />
  if (page === 'attractions') return <GuideAttractions />
  if (page === 'guide-bookings') return <GuideBookings />
  if (page === 'reviews') return <GuideReviews />
  if (page === 'messages') return <GuideMessages />
  if (page === 'experiences') return <CommunityExperiences />
  return <GuideDashboard />
}

/* ── The guide registration flow ── */
function GuideRegistrationPrompt({ user, guideRequests }) {
  const myReq = guideRequests.find(r => r.email === user?.email || r.name === user?.name)
  if (myReq?.status === 'approved') return null
  if (myReq?.status === 'pending') return (
    <Alert type="amber">
      <AlertCircle size={15} />
      Your guide registration is <strong>pending admin approval</strong>. You'll be notified once approved. Some features are restricted until then.
    </Alert>
  )
  if (myReq?.status === 'rejected') return (
    <Alert type="red">
      <AlertCircle size={15} />
      Your guide registration was rejected. Please contact support for more information.
    </Alert>
  )
  return null
}

function GuideDashboard() {
  const { user, guideRequests, guideBookings } = useApp()
  const myReq = guideRequests.find(r => r.name === user?.name)
  const isApproved = myReq?.status === 'approved'
  const myBookings = guideBookings.filter(b => b.guide === user?.name)

  return (
    <>
      <Topbar title="Guide Dashboard" sub={`Welcome, ${user?.name?.split(' ')[0]}!`}>
        <span className={`badge ${isApproved ? 'bg-green' : 'bg-amber'}`}>
          {isApproved ? '✓ Verified Guide' : '⏳ Pending Approval'}
        </span>
      </Topbar>
      <div className="page afu">
        <GuideRegistrationPrompt user={user} guideRequests={guideRequests} />

        {!myReq && (
          <Alert type="blue">
            <Shield size={15} />
            You haven't submitted a guide registration yet. Go to <strong>Add Insight</strong> to get started, or complete your registration below.
          </Alert>
        )}

        <div className="stats-row">
          {[
            { lbl: 'Total Insights', val: '8', color: '#EA580C' },
            { lbl: 'Tourists Helped', val: myBookings.length, color: '#2563EB' },
            { lbl: 'Avg. Rating', val: '4.9★', color: '#D97706' },
            { lbl: 'Status', val: isApproved ? 'Active' : 'Pending', color: isApproved ? '#16A34A' : '#D97706' },
          ].map(s => (
            <div key={s.lbl} className="stat-card">
              <div className="stat-stripe" style={{ background: s.color }} />
              <div className="stat-lbl">{s.lbl}</div>
              <div className="stat-val" style={{ fontSize: s.val.length > 4 ? '20px' : '28px' }}>{s.val}</div>
            </div>
          ))}
        </div>

        <div className="g2">
          {/* My Profile */}
          <div className="card card-p">
            <div className="sh-title mb16">My Guide Profile</div>
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ width: '68px', height: '68px', borderRadius: '16px', background: 'linear-gradient(135deg,#16A34A,#22C55E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '20px', color: '#fff', flexShrink: 0 }}>
                {user?.name?.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>{user?.name}</div>
                <div style={{ fontSize: '12.5px', color: '#94A3B8', marginTop: '2px' }}>{myReq?.location || 'Location not set'}</div>
                <div style={{ marginTop: '6px' }}><span className={`badge ${isApproved ? 'bg-green' : 'bg-amber'}`}>{isApproved ? '✓ Verified by Admin' : '⏳ Awaiting Approval'}</span></div>
              </div>
            </div>
            {myReq && (
              <div style={{ background: '#F8FAFC', borderRadius: '10px', padding: '13px 14px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>SPECIALTIES</div>
                <div style={{ fontSize: '13px', color: '#475569' }}>{myReq.specialties}</div>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#334155', marginTop: '10px', marginBottom: '4px' }}>EXPERIENCE</div>
                <div style={{ fontSize: '13px', color: '#475569' }}>{myReq.experience}</div>
              </div>
            )}
            {!myReq && (
              <div style={{ textAlign: 'center', padding: '16px', background: '#F8FAFC', borderRadius: '10px', border: '2px dashed #E2E8F0' }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>📋</div>
                <div style={{ fontWeight: '700', color: '#94A3B8', marginBottom: '6px', fontSize: '13.5px' }}>Complete your registration</div>
                <p style={{ fontSize: '12px', color: '#CBD5E1' }}>Submit your guide application for admin approval. Once approved, tourists can book you.</p>
              </div>
            )}
          </div>

          {/* How it works */}
          <div className="card card-p">
            <div className="sh-title mb16">How Guide Registration Works</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { step: '1', title: 'Submit Application', desc: 'Fill in your specialties, location, and experience via Add Insight', done: !!myReq, color: '#2563EB' },
                { step: '2', title: 'Admin Reviews', desc: 'Our admin team reviews your application — usually within 24 hours', done: myReq?.status === 'approved', color: '#D97706' },
                { step: '3', title: 'Get Approved', desc: 'Once approved, your profile goes live and tourists can book you', done: myReq?.status === 'approved', color: '#16A34A' },
                { step: '4', title: 'Accept Bookings', desc: 'Tourists book you for guided tours. Manage bookings in your dashboard', done: false, color: '#6366F1' },
              ].map(s => (
                <div key={s.step} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: s.done ? s.color : `${s.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '800', color: s.done ? '#fff' : s.color, flexShrink: 0 }}>
                    {s.done ? '✓' : s.step}
                  </div>
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: '700', color: s.done ? '#0F172A' : '#94A3B8' }}>{s.title}</div>
                    <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function MyInsights() {
  const insights = [
    { id: 1, title: 'Hidden Waterfalls of Nilgiris', cat: 'Nature', loc: 'Ooty, India', views: 892, likes: 234, date: '2025-03-15', status: 'published' },
    { id: 2, title: 'Best Sunrise Spots in Ooty', cat: 'Photography', loc: 'Ooty, India', views: 1240, likes: 456, date: '2025-03-08', status: 'published' },
    { id: 3, title: 'Authentic Local Cuisine Guide', cat: 'Food', loc: 'Nilgiris, India', views: 678, likes: 189, date: '2025-02-28', status: 'published' },
    { id: 4, title: 'Secret Trekking Routes', cat: 'Adventure', loc: 'Coonoor, India', views: 445, likes: 112, date: '2025-02-14', status: 'draft' },
  ]
  return (
    <>
      <Topbar title="My Insights" sub="Your local knowledge contributions">
        <button className="btn btn-orange btn-sm"><PlusCircle size={14} />New Insight</button>
      </Topbar>
      <div className="page afu">
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Title</th><th>Category</th><th>Location</th><th>Views</th><th>Likes</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {insights.map(ins => (
                <tr key={ins.id}>
                  <td><strong>{ins.title}</strong></td>
                  <td><span className="badge bg-blue">{ins.cat}</span></td>
                  <td style={{ fontSize: '12.5px' }}>{ins.loc}</td>
                  <td><span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={12} />{ins.views.toLocaleString()}</span></td>
                  <td><span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><ThumbsUp size={12} />{ins.likes}</span></td>
                  <td style={{ fontSize: '12px', color: '#94A3B8' }}>{ins.date}</td>
                  <td><span className={`badge ${ins.status === 'published' ? 'bg-green' : 'bg-gray'}`}>{ins.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function AddInsight() {
  const { addAttraction, guideRequests, user } = useApp()
  const [f, setF] = useState({ title: '', location: '', country: '', continent: 'Asia', category: 'Nature', bestTime: '', tip: '', desc: '' })
  const [regF, setRegF] = useState({ specialties: '', experience: '', location: '' })
  const [tab, setTab] = useState('insight')
  const [done, setDone] = useState(false)
  const [regDone, setRegDone] = useState(false)
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))
  const setR = (k, v) => setRegF(p => ({ ...p, [k]: v }))

  const myReq = guideRequests.find(r => r.name === user?.name)

  const submit = () => {
    if (!f.title || !f.location) return
    addAttraction({ name: f.title, location: f.location, country: f.country, continent: f.continent, category: f.category, desc: f.desc, bestTime: f.bestTime, emoji: '📍', tip: f.tip })
    setDone(true)
    setF({ title: '', location: '', country: '', continent: 'Asia', category: 'Nature', bestTime: '', tip: '', desc: '' })
    setTimeout(() => setDone(false), 4000)
  }

  return (
    <>
      <Topbar title="Add Insight / Register as Guide" sub="Share knowledge or apply to become a verified guide" />
      <div className="page afu" style={{ maxWidth: '740px' }}>
        <div className="tabs">
          <button className={`tab${tab === 'insight' ? ' on' : ''}`} onClick={() => setTab('insight')}>📝 Add Attraction Insight</button>
          <button className={`tab${tab === 'register' ? ' on' : ''}`} onClick={() => setTab('register')}>🧭 Register as Local Guide</button>
        </div>

        {tab === 'insight' && (
          <div className="card card-p">
            {done && <Alert type="green"><Check size={15} />Insight published successfully!</Alert>}
            <div className="row-2 mb16">
              <div className="fgrp"><label>Attraction / Place Title *</label><input value={f.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Hidden Waterfall Trail" /></div>
              <div className="fgrp"><label>Category</label>
                <select value={f.category} onChange={e => set('category', e.target.value)}>
                  {['Nature', 'Food', 'Adventure', 'Photography', 'Spiritual', 'Cultural', 'Heritage', 'Wildlife'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="row-2 mb16">
              <div className="fgrp"><label>Full Location *</label><input value={f.location} onChange={e => set('location', e.target.value)} placeholder="City, Region" /></div>
              <div className="fgrp"><label>Country</label><input value={f.country} onChange={e => set('country', e.target.value)} placeholder="e.g. India" /></div>
            </div>
            <div className="row-2 mb16">
              <div className="fgrp"><label>Continent</label>
                <select value={f.continent} onChange={e => set('continent', e.target.value)}>
                  {['Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="fgrp"><label>Best Time to Visit</label><input value={f.bestTime} onChange={e => set('bestTime', e.target.value)} placeholder="e.g. Early Morning, Oct–Mar" /></div>
            </div>
            <div className="fgrp mb16"><label>Description</label><textarea rows={3} value={f.desc} onChange={e => set('desc', e.target.value)} placeholder="Describe this place — what makes it special…" /></div>
            <div className="fgrp mb24"><label>💡 Your Exclusive Local Tip</label><input value={f.tip} onChange={e => set('tip', e.target.value)} placeholder="The one tip only a local would know…" /></div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost">Save Draft</button>
              <button className="btn btn-orange" onClick={submit}>Publish Insight</button>
            </div>
          </div>
        )}

        {tab === 'register' && (
          <div className="card card-p">
            {myReq ? (
              <Alert type={myReq.status === 'approved' ? 'green' : myReq.status === 'rejected' ? 'red' : 'amber'}>
                <Shield size={15} />
                {myReq.status === 'approved' && '🎉 You are already a verified guide! Tourists can now book you.'}
                {myReq.status === 'pending' && 'Your application is pending admin review. You will be notified once approved.'}
                {myReq.status === 'rejected' && 'Your application was rejected. Please contact support.'}
              </Alert>
            ) : (
              <>
                {regDone && <Alert type="green"><Check size={15} />Registration submitted! An admin will review and approve your application.</Alert>}
                <Alert type="blue">
                  <Shield size={15} />
                  After submitting, an admin will review your application. Once approved, tourists can find and book you directly.
                </Alert>
                <div className="fgrp mb16"><label>Your Location *</label><input value={regF.location} onChange={e => setR('location', e.target.value)} placeholder="City, Region, Country" /></div>
                <div className="fgrp mb16"><label>Specialties (comma-separated) *</label><input value={regF.specialties} onChange={e => setR('specialties', e.target.value)} placeholder="Nature Walks, Photography, Local Cuisine, Heritage Sites…" /></div>
                <div className="fgrp mb16"><label>Years of Experience *</label><input value={regF.experience} onChange={e => setR('experience', e.target.value)} placeholder="e.g. 8 years" /></div>
                <div className="fgrp mb24"><label>Why should tourists choose you?</label><textarea rows={3} placeholder="Tell tourists what makes you the best guide in your region…" /></div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-orange" onClick={() => { if (regF.location && regF.specialties && regF.experience) { setRegDone(true); setTimeout(() => setRegDone(false), 5000) } }}>
                    Submit for Admin Approval
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  )
}

function GuideAttractions() {
  const { attractions } = useApp()
  return (
    <>
      <Topbar title="Nearby Attractions" sub="Manage and recommend tourist attractions" />
      <div className="page afu">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {attractions.slice(0, 6).map(a => (
            <div key={a.id} className="card card-p" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '14px', background: 'linear-gradient(135deg,#0F3D2E,#1B7A5A)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', flexShrink: 0 }}>{a.emoji}</div>
              <div style={{ flex: 1 }}>
                <div className="fbet mb4">
                  <strong style={{ fontSize: '15px' }}>{a.name}</strong>
                  <span className="badge bg-blue">{a.category}</span>
                </div>
                <div style={{ fontSize: '12.5px', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><MapPin size={11} />{a.location}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><Clock size={11} />{a.bestTime}</span>
                </div>
                <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.6', marginBottom: '8px' }}>{a.desc}</p>
                <div style={{ background: '#F0FDF4', borderRadius: '8px', padding: '9px 12px', borderLeft: '3px solid #16A34A', display: 'inline-block', width: '100%' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#15803D' }}>💡 </span>
                  <span style={{ fontSize: '12px', color: '#166534' }}>{a.tip}</span>
                </div>
              </div>
              <Stars rating={a.rating} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function GuideBookings() {
  const { guideBookings, user } = useApp()
  const mine = guideBookings.filter(b => b.guide === user?.name)
  return (
    <>
      <Topbar title="My Guide Bookings" sub="Tourist bookings for your guide services" />
      <div className="page afu">
        {mine.length > 0 ? (
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Booking ID</th><th>Tourist</th><th>Location</th><th>Date</th><th>Duration</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {mine.map(b => (
                  <tr key={b.id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '11px', color: '#94A3B8' }}>{b.id}</td>
                    <td><strong>{b.tourist}</strong></td>
                    <td style={{ fontSize: '12.5px' }}>{b.location}</td>
                    <td style={{ fontSize: '12.5px' }}>{b.date}</td>
                    <td>{b.duration}</td>
                    <td><strong style={{ color: '#EA580C' }}>{b.total}</strong></td>
                    <td><span className={`badge ${b.status === 'confirmed' ? 'bg-green' : 'bg-amber'}`}>{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty">
            <div className="empty-ico">📋</div>
            <h3>No bookings yet</h3>
            <p>Once tourists book your guide services, they'll appear here.</p>
          </div>
        )}
      </div>
    </>
  )
}

function GuideReviews() {
  const { globalReviews, user } = useApp()
  const myReviews = globalReviews.filter(r => r.type === 'guide' && r.targetName === user?.name)

  return (
    <>
      <Topbar title="My Reviews" sub="What tourists say about your guided tours" />
      <div className="page afu">
        <div style={{ display: 'flex', gap: '20px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div className="card card-p" style={{ textAlign: 'center', minWidth: '160px' }}>
            <div style={{ fontSize: '46px', fontWeight: '800', color: '#0F172A', lineHeight: '1', fontFamily: "'Playfair Display',serif" }}>4.9</div>
            <Stars rating={4.9} />
            <div style={{ fontSize: '12.5px', color: '#94A3B8', marginTop: '6px' }}>Based on {myReviews.length} reviews</div>
          </div>
          <div style={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map(r => (
              <div key={r} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <Stars rating={r} />
                <div className="prog-bar" style={{ flex: 1 }}>
                  <div className="prog-fill" style={{ width: `${[68, 22, 7, 2, 1][5 - r]}%`, background: '#F59E0B' }} />
                </div>
                <span style={{ fontSize: '12px', color: '#94A3B8', width: '28px' }}>{[68, 22, 7, 2, 1][5 - r]}%</span>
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
          {myReviews.length === 0 && <div className="empty"><h3>No reviews yet</h3><p>You haven't received any reviews yet.</p></div>}
        </div>
      </div>
    </>
  )
}

function GuideMessages() {
  const [active, setActive] = useState(0)
  const [msg, setMsg] = useState('')
  const convos = [
    { name: 'Sarah Johnson', last: 'Is the trek suitable for beginners?', time: '1h ago', unread: 1 },
    { name: 'Arjun Mehta', last: 'Thank you for an amazing experience!', time: '3h ago', unread: 0 },
  ]
  return (
    <>
      <Topbar title="Messages" sub="Connect with tourists" />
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
              <div className="chat-l">Is the Nilgiri trek suitable for beginners?</div>
              <div className="chat-r">Absolutely! I offer tours specifically for beginners. We take the easier trail and go at a comfortable pace 🌿</div>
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
