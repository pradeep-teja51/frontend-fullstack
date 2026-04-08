import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Topbar, Stars, Alert, Modal, CommunityExperiences } from '../../components/Shared'
import { TrendingUp, Users, Home, BookOpen, Star, BarChart2, Shield, Check, X, Trash2, Edit2, Eye, Search, Globe, AlertCircle } from 'lucide-react'

export default function AdminPages({ page }) {
  if (page === 'dashboard') return <AdminHome />
  if (page === 'users') return <ManageUsers />
  if (page === 'listings') return <ManageListings />
  if (page === 'bookings') return <ManageBookings />
  if (page === 'reviews') return <ManageReviews />
  if (page === 'experiences') return <CommunityExperiences />
  if (page === 'guide-requests') return <GuideApprovals />
  if (page === 'analytics') return <Analytics />
  return <AdminHome />
}

function AdminHome() {
  const { listings, bookings, users, guideRequests, activeLogins, actionHistory } = useApp()
  const pending = guideRequests.filter(r => r.status === 'pending').length
  return (
    <>
      <Topbar title="Admin Dashboard" sub="Platform overview and management" />
      <div className="page afu">
        {pending > 0 && (
          <Alert type="amber">
            <AlertCircle size={16} />
            {pending} Local Guide application{pending > 1 ? 's' : ''} waiting for your approval. Go to Guide Approvals.
          </Alert>
        )}
        <div className="stats-row">
          {[
            { lbl: 'Total Users', val: users.length, chg: '+12%', up: true, color: '#6366F1' },
            { lbl: 'Active Listings', val: listings.length, chg: '+8%', up: true, color: '#EA580C' },
            { lbl: 'Total Bookings', val: bookings.length, chg: '+23%', up: true, color: '#2563EB' },
            { lbl: 'Pending Guides', val: pending, chg: '', up: null, color: '#D97706' },
          ].map(s => (
            <div key={s.lbl} className="stat-card">
              <div className="stat-stripe" style={{ background: s.color }} />
              <div className="stat-lbl">{s.lbl}</div>
              <div className="stat-val">{s.val}</div>
              {s.chg && <div className={`stat-chg${s.up ? ' up' : ' dn'}`}><TrendingUp size={12} />{s.chg} vs last month</div>}
            </div>
          ))}
        </div>

        <div className="g2">
          {/* Recent bookings */}
          <div>
            <div className="sh"><div className="sh-title">Recent Bookings</div></div>
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>Tourist</th><th>Homestay</th><th>Status</th><th>Total</th></tr></thead>
                <tbody>
                  {bookings.slice(0, 5).map(b => (
                    <tr key={b.id}>
                      <td><strong>{b.tourist}</strong></td>
                      <td style={{ fontSize: '12.5px', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.homestay}</td>
                      <td><span className={`badge ${b.status === 'confirmed' ? 'bg-green' : b.status === 'pending' ? 'bg-amber' : 'bg-blue'}`}>{b.status}</span></td>
                      <td><strong style={{ color: '#EA580C' }}>{b.total}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Users by role */}
          <div>
            <div className="sh"><div className="sh-title">Users by Role</div></div>
            <div className="card card-p">
              {[
                { role: 'Tourist', count: users.filter(u => u.role === 'Tourist').length, color: '#2563EB' },
                { role: 'Host', count: users.filter(u => u.role === 'Host').length, color: '#EA580C' },
                { role: 'Local Guide', count: users.filter(u => u.role === 'LocalGuide').length, color: '#16A34A' },
                { role: 'Admin', count: users.filter(u => u.role === 'Admin').length, color: '#6366F1' },
              ].map(r => (
                <div key={r.role} style={{ marginBottom: '14px' }}>
                  <div className="fbet mb4">
                    <span style={{ fontSize: '13px', fontWeight: '600', color: '#334155' }}>{r.role}</span>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{r.count}</span>
                  </div>
                  <div className="prog-bar">
                    <div className="prog-fill" style={{ width: `${(r.count / users.length) * 100}%`, background: r.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Logins & Actions */}
        <div className="g2" style={{ marginTop: '24px' }}>
          <div>
            <div className="sh"><div className="sh-title">Recently Logged In Users</div></div>
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>User</th><th>Role</th><th>Login Time</th></tr></thead>
                <tbody>
                  {activeLogins.length > 0 ? activeLogins.slice(0, 10).map(l => (
                    <tr key={l.id}>
                      <td><strong>{l.user}</strong></td>
                      <td><span className={`badge ${l.role === 'Admin' ? 'bg-purple' : l.role === 'Host' ? 'bg-orange' : l.role === 'Tourist' ? 'bg-blue' : 'bg-green'}`}>{l.role}</span></td>
                      <td style={{ fontSize: '12px', color: '#64748B' }}>{l.time}</td>
                    </tr>
                  )) : <tr><td colSpan="3">No active logins recorded yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <div className="sh"><div className="sh-title">Platform Action History</div></div>
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>User</th><th>Action</th><th>Time</th></tr></thead>
                <tbody>
                  {actionHistory && actionHistory.length > 0 ? actionHistory.slice(0, 10).map(a => (
                    <tr key={a.id}>
                      <td><strong>{a.user}</strong> <span style={{ fontSize: '10px', color: '#94A3B8' }}>({a.role})</span></td>
                      <td style={{ fontSize: '12.5px' }}>{a.action}</td>
                      <td style={{ fontSize: '12px', color: '#64748B' }}>{a.time}</td>
                    </tr>
                  )) : <tr><td colSpan="3">No history recorded yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function ManageUsers() {
  const { users, toggleUser } = useApp()
  const [q, setQ] = useState('')
  const filtered = users.filter(u => u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <Topbar title="Manage Users" sub={`${users.length} registered users`}>
        <button className="btn btn-blue btn-sm">+ Add User</button>
      </Topbar>
      <div className="page afu">
        <div className="input-wrap" style={{ maxWidth: '360px', marginBottom: '16px' }}>
          <Search size={15} />
          <input placeholder="Search users…" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Country</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: u.role === 'Admin' ? '#6366F1' : u.role === 'Host' ? '#EA580C' : u.role === 'Tourist' ? '#2563EB' : '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '800', color: '#fff', flexShrink: 0 }}>
                        {u.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <strong>{u.name}</strong>
                    </div>
                  </td>
                  <td style={{ fontSize: '12.5px' }}>{u.email}</td>
                  <td><span className={`badge ${u.role === 'Admin' ? 'bg-purple' : u.role === 'Host' ? 'bg-orange' : u.role === 'Tourist' ? 'bg-blue' : 'bg-green'}`}>{u.role}</span></td>
                  <td>{u.country}</td>
                  <td><span className={`badge ${u.status === 'active' ? 'bg-green' : 'bg-red'}`}>● {u.status}</span></td>
                  <td style={{ fontSize: '12.5px', color: '#94A3B8' }}>{u.joined}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}><Eye size={13} /></button>
                      <button className="btn btn-sm" style={{ padding: '4px 8px', background: u.status === 'active' ? '#FEF2F2' : '#F0FDF4', color: u.status === 'active' ? '#B91C1C' : '#15803D', border: 'none' }} onClick={() => toggleUser(u.id)}>
                        {u.status === 'active' ? 'Suspend' : 'Activate'}
                      </button>
                    </div>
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

function ManageListings() {
  const { listings, removeListing } = useApp()
  const [q, setQ] = useState('')
  const fl = listings.filter(l => l.name.toLowerCase().includes(q.toLowerCase()) || l.location.toLowerCase().includes(q.toLowerCase()) || l.country.toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <Topbar title="All Listings" sub={`${listings.length} homestays across ${[...new Set(listings.map(l => l.country))].length} countries`} />
      <div className="page afu">
        <div className="input-wrap" style={{ maxWidth: '360px', marginBottom: '16px' }}>
          <Search size={15} />
          <input placeholder="Search by name, location, country…" value={q} onChange={e => setQ(e.target.value)} />
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Property</th><th>Host</th><th>Location</th><th>Country</th><th>Price/night</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {fl.map(h => (
                <tr key={h.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: h.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{h.emoji}</div>
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '13px' }}>{h.name}</div>
                        <div style={{ fontSize: '11px', color: '#94A3B8' }}>{h.category}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: '12.5px' }}>{h.host}</td>
                  <td style={{ fontSize: '12.5px', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.location}</td>
                  <td><span className="pill">🌍 {h.country}</span></td>
                  <td><strong style={{ color: '#EA580C' }}>{h.currency}{h.price.toLocaleString()}</strong></td>
                  <td><Stars rating={h.rating} /></td>
                  <td><span className={`badge ${h.available ? 'bg-green' : 'bg-red'}`}>{h.available ? 'Available' : 'Booked'}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}><Edit2 size={13} /></button>
                      <button className="btn btn-sm" style={{ padding: '4px 8px', background: '#FEF2F2', color: '#B91C1C', border: 'none' }} onClick={() => removeListing(h.id)}><Trash2 size={13} /></button>
                    </div>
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

function ManageBookings() {
  const { bookings } = useApp()
  return (
    <>
      <Topbar title="All Bookings" sub={`${bookings.length} total bookings`} />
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
            <thead><tr><th>Booking ID</th><th>Tourist</th><th>Homestay</th><th>Check-in</th><th>Check-out</th><th>Guests</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: '11.5px', color: '#94A3B8' }}>{b.id}</td>
                  <td><strong>{b.tourist}</strong></td>
                  <td style={{ fontSize: '12.5px', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.homestay}</td>
                  <td style={{ fontSize: '12.5px' }}>{b.checkIn}</td>
                  <td style={{ fontSize: '12.5px' }}>{b.checkOut}</td>
                  <td>{b.guests}</td>
                  <td><strong style={{ color: '#EA580C' }}>{b.total}</strong></td>
                  <td><span className={`badge ${b.status === 'confirmed' ? 'bg-green' : b.status === 'pending' ? 'bg-amber' : 'bg-blue'}`}>{b.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function ManageReviews() {
  const { globalReviews } = useApp()
  return (
    <>
      <Topbar title="Reviews" sub="All guest reviews across the platform" />
      <div className="page afu">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {globalReviews.length > 0 ? globalReviews.map((r, i) => (
            <div key={i} className="card card-p" style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '12px', flexShrink: 0 }}>{r.tourist?.substring(0, 2).toUpperCase()}</div>
              <div style={{ flex: 1 }}>
                <div className="fbet mb4">
                  <div><strong>{r.tourist}</strong><span style={{ fontSize: '12px', color: '#94A3B8', marginLeft: '8px' }}>→ {r.targetName}</span></div>
                  <span style={{ fontSize: '11.5px', color: '#94A3B8' }}>{r.date}</span>
                </div>
                <Stars rating={r.rating || 5} />
                <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.6', marginTop: '6px' }}>{r.text}</p>
                {r.type === 'guide' && (
                  <button onClick={() => alert(`Feedback sent to Local Guide: ${r.targetName}`)} className="btn btn-sm" style={{ marginTop: '12px', background: '#EFF6FF', color: '#2563EB', border: '1px solid #BFDBFE' }}>Forward Feedback to Guide</button>
                )}
              </div>
              <button className="btn btn-sm" style={{ padding: '4px 8px', background: '#FEF2F2', color: '#B91C1C', border: 'none', flexShrink: 0 }}><Trash2 size={13} /></button>
            </div>
          )) : <div className="empty" style={{ textAlign: 'center', padding: '40px' }}><h3 style={{ fontSize: '18px' }}>No reviews yet</h3><p style={{ color: '#64748B' }}>Tourists haven't left any experiences yet.</p></div>}
        </div>
      </div>
    </>
  )
}

function GuideApprovals() {
  const { guideRequests, approveGuide, rejectGuide } = useApp()
  return (
    <>
      <Topbar title="Guide Approvals" sub="Review and approve/reject local guide registrations" />
      <div className="page afu">
        <Alert type="blue">
          <Shield size={15} />
          Local Guides must be approved before tourists can book them. Review their experience and specialties carefully.
        </Alert>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {guideRequests.map(r => (
            <div key={r.id} className="card card-p">
              <div className="fbet">
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', flex: 1 }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'linear-gradient(135deg,#16A34A,#22C55E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '14px', color: '#fff', flexShrink: 0 }}>
                    {r.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                      <strong style={{ fontSize: '15px' }}>{r.name}</strong>
                      <span className={`badge ${r.status === 'approved' ? 'bg-green' : r.status === 'rejected' ? 'bg-red' : 'bg-amber'}`}>{r.status}</span>
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#94A3B8', marginBottom: '6px' }}>📧 {r.email} · 📍 {r.location}</div>
                    <div style={{ fontSize: '13px', color: '#475569', marginBottom: '4px' }}><strong>Specialties:</strong> {r.specialties}</div>
                    <div style={{ fontSize: '13px', color: '#475569' }}><strong>Experience:</strong> {r.experience}</div>
                    <div style={{ fontSize: '11.5px', color: '#94A3B8', marginTop: '4px' }}>Applied: {r.appliedOn}</div>
                  </div>
                </div>
                {r.status === 'pending' && (
                  <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                    <button className="btn btn-green btn-sm" onClick={() => approveGuide(r.id)}>
                      <Check size={14} />Approve
                    </button>
                    <button className="btn btn-red btn-sm" onClick={() => rejectGuide(r.id)}>
                      <X size={14} />Reject
                    </button>
                  </div>
                )}
                {r.status !== 'pending' && (
                  <span className={`badge ${r.status === 'approved' ? 'bg-green' : 'bg-red'}`} style={{ flexShrink: 0 }}>
                    {r.status === 'approved' ? '✓ Approved' : '✗ Rejected'}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function Analytics() {
  const { listings, bookings, users } = useApp()
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  const vals = [28, 45, 67, 89, 112, 134]
  const max = Math.max(...vals)
  return (
    <>
      <Topbar title="Platform Analytics" sub="Key metrics and performance data" />
      <div className="page afu">
        <div className="stats-row">
          {[
            { lbl: 'Monthly Active Users', val: '12,840', color: '#EA580C' },
            { lbl: 'Avg. Booking Value', val: '$180', color: '#2563EB' },
            { lbl: 'Host Satisfaction', val: '94%', color: '#16A34A' },
            { lbl: 'Guide Approval Rate', val: '78%', color: '#6366F1' },
          ].map(s => (
            <div key={s.lbl} className="stat-card">
              <div className="stat-stripe" style={{ background: s.color }} />
              <div className="stat-lbl">{s.lbl}</div>
              <div className="stat-val">{s.val}</div>
            </div>
          ))}
        </div>

        <div className="g2">
          {/* Bar chart */}
          <div className="card card-p">
            <div className="sh-title mb16">Monthly Bookings (2025)</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '180px', borderBottom: '1px solid #E2E8F0', paddingBottom: '28px', position: 'relative' }}>
              {vals.map((v, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', height: '100%', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#EA580C' }}>{v}</span>
                  <div style={{ width: '100%', height: `${(v / max) * 150}px`, background: i === vals.length - 1 ? '#EA580C' : '#FED7AA', borderRadius: '6px 6px 0 0', transition: 'height 0.3s' }} />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              {months.map((m, i) => <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: '11.5px', color: '#94A3B8', fontWeight: '600' }}>{m}</div>)}
            </div>
          </div>

          {/* Continent distribution */}
          <div className="card card-p">
            <div className="sh-title mb16">Listings by Continent</div>
            {[
              { name: 'Asia', count: listings.filter(l => l.continent === 'Asia').length, color: '#EA580C' },
              { name: 'Europe', count: listings.filter(l => l.continent === 'Europe').length, color: '#2563EB' },
              { name: 'Africa', count: listings.filter(l => l.continent === 'Africa').length, color: '#16A34A' },
              { name: 'Americas', count: listings.filter(l => l.continent === 'South America' || l.continent === 'North America').length, color: '#D97706' },
              { name: 'Oceania', count: listings.filter(l => l.continent === 'Oceania').length, color: '#6366F1' },
            ].map(c => (
              <div key={c.name} style={{ marginBottom: '13px' }}>
                <div className="fbet" style={{ marginBottom: '5px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '600' }}>{c.name}</span>
                  <span style={{ fontSize: '13px', fontWeight: '700' }}>{c.count} listings</span>
                </div>
                <div className="prog-bar">
                  <div className="prog-fill" style={{ width: `${(c.count / listings.length) * 100}%`, background: c.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
