import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Topbar, Stars, Alert, Modal, PropertyCard, CommunityExperiences } from '../../components/Shared'
import { Search, MapPin, Star, Clock, Heart, X, Check, Users, User, Calendar, Globe, Map as MapIcon, Shield } from 'lucide-react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: iconRetina,
  iconUrl: iconUrl,
  shadowUrl: shadowUrl
});

function MapUpdater({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

const CONTINENTS = ['All', 'Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania']
const CATEGORIES = ['All', 'Heritage', 'Nature', 'Cultural', 'Waterfront', 'Mountain', 'Wildlife', 'Luxury', 'Adventure', 'Unique']

export default function TouristPages({ page }) {
  if (page === 'discover') return <DiscoverPage />
  if (page === 'search') return <SearchByPlace />
  if (page === 'attractions') return <AttractionsPage />
  if (page === 'guides') return <BookGuide />
  if (page === 'bookings') return <TouristBookings />
  if (page === 'wishlist') return <WishlistPage />
  if (page === 'experiences') return <CommunityExperiences />
  return <DiscoverPage />
}

/* ── DISCOVER ── */
function DiscoverPage() {
  const { listings, wishlist, toggleWishlist, addBooking, user } = useApp()
  const [q, setQ] = useState('')
  const [searchedCity, setSearchedCity] = useState('')
  const [bookModal, setBookModal] = useState(null)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [booked, setBooked] = useState(false)
  const [selPriceTier, setSelPriceTier] = useState(null)

  let filtered = listings.filter(l =>
    !searchedCity ? false : (l.location.toLowerCase().includes(searchedCity.toLowerCase()) || l.country.toLowerCase().includes(searchedCity.toLowerCase()))
  )

  if (searchedCity && filtered.length === 0) {
    const city = searchedCity.charAt(0).toUpperCase() + searchedCity.slice(1)
    filtered = [
      { id: 9901, name: `Luxury Hotels`, location: city, category: 'Top Rated', rating: 4.9, reviews: 120, host: 'Elena P.', price: 250, currency: '$', emoji: '🏰', grad: 'linear-gradient(135deg,#c8a165,#e9d4a8)', available: true, desc: `Exclusive central access in ${city}.` },
      { id: 9902, name: `Premium Hotels`, location: city, category: 'Premier', rating: 4.8, reviews: 89, host: 'Aarav M.', price: 180, currency: '$', emoji: '🏙️', grad: 'linear-gradient(135deg,#000000,#1E3A5F)', available: true, desc: `Amazing views of the ${city} skyline.` },
      { id: 9903, name: `Budget Hotels`, location: city, category: 'Comfort', rating: 4.7, reviews: 45, host: 'Sarah J.', price: 120, currency: '$', emoji: '🏡', grad: 'linear-gradient(135deg,#4c3496,#7e6bb7)', available: true, desc: `Quiet haven close to central ${city}.` },
    ]
  }

  const confirmBook = () => {
    if (!bookModal) return
    const nights = checkIn && checkOut ? Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))) : 3
    addBooking({ tourist: user?.name || 'Tourist', touristId: user?.id || 99, homestay: bookModal.name, homestayId: bookModal.id, checkIn: checkIn || 'TBD', checkOut: checkOut || 'TBD', guests: parseInt(guests), total: `${bookModal.currency || '$'}${(bookModal.price * nights).toLocaleString()}`, hostId: bookModal.hostId })
    setBookModal(null)
    setBooked(true)
    setTimeout(() => setBooked(false), 4000)
  }

  return (
    <>
      <Topbar title="Discover Premium Stays" sub="Find elegant accommodations in any city" />
      <div className="page afu">
        {booked && <Alert type="green"><Check size={15} />Booking submitted! Check "My Bookings" to track it.</Alert>}

        {!searchedCity ? (
          <div style={{ padding: '60px 40px', background: 'linear-gradient(135deg,#000000 0%,#1E3A5F 60%,#000000 100%)', borderRadius: '16px', color: '#fff', textAlign: 'center' }}>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: '36px', marginBottom: '16px' }}>Begin Your Journey</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px', marginBottom: '32px' }}>Enter a city name to discover our premium stays and boutique accommodations.</p>
            <div style={{ display: 'flex', maxWidth: '450px', margin: '0 auto', background: '#fff', borderRadius: '8px', padding: '6px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && setSearchedCity(q)}
                placeholder="E.g., Paris, Tokyo, New York..."
                style={{ border: 'none', background: 'transparent', flex: 1, padding: '12px 16px', fontSize: '16px', outline: 'none', color: '#000000', fontWeight: '600' }}
              />
              <button onClick={() => setSearchedCity(q)} className="btn btn-orange" style={{ padding: '0 24px', fontSize: '15px' }}>Search Stays</button>
            </div>

            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginTop: '60px' }}>
              {[['12+', 'Countries'], ['6', 'Continents'], ['2,400+', 'Stays']].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '26px', fontWeight: '700', color: '#fff' }}>{v}</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#000000' }}>
                {selPriceTier ? `Best ${selPriceTier} in ` : `Hotel Types in `}<span style={{ color: '#06B6D4' }}>{searchedCity}</span>
              </div>
              <div>
                {selPriceTier && <button onClick={() => setSelPriceTier(null)} className="btn btn-outline btn-sm" style={{ marginRight: '10px' }}>Back to Categories</button>}
                <button onClick={() => { setSearchedCity(''); setQ(''); setSelPriceTier(null); }} className="btn btn-outline btn-sm">Search Another City</button>
              </div>
            </div>

            <div className="g3">
              {!selPriceTier ? filtered.map(h => (
                <div key={h.id} style={{ cursor: 'pointer' }} onClick={() => setSelPriceTier(h.name)}>
                  <PropertyCard h={h} onBook={() => setSelPriceTier(h.name)} onView={() => setSelPriceTier(h.name)} viewLabel="View Hotels" wishlisted={false} onWishlist={null} />
                </div>
              )) : (() => {
                const city = searchedCity.charAt(0).toUpperCase() + searchedCity.slice(1);
                let list = [];
                if (selPriceTier.includes('Luxury')) {
                  list = [
                    { id: 101, name: `Grand ${city} Resort`, price: 300, currency: '$', category: "Luxury", emoji: "🌴", location: city, grad: 'linear-gradient(135deg,#c8a165,#e9d4a8)', desc: `Premium service in ${city}.`, rating: 5.0, reviews: 200, host: 'Admin' },
                    { id: 102, name: `${city} Palace Hotel`, price: 450, currency: '$', category: "Luxury", emoji: "👑", location: city, grad: 'linear-gradient(135deg,#000000,#1E3A5F)', desc: `Live like a king in ${city}.`, rating: 4.9, reviews: 320, host: 'Admin' }
                  ];
                } else if (selPriceTier.includes('Premium') || selPriceTier.includes('Skyline')) {
                  list = [
                    { id: 104, name: `Skyview ${city} Suites`, price: 190, currency: '$', category: "Premium", emoji: "🏙️", location: city, grad: 'linear-gradient(135deg,#2563EB,#06B6D4)', desc: `High rise stay.`, rating: 4.8, reviews: 150, host: 'Admin' },
                    { id: 105, name: `${city} Central Plaza`, price: 160, currency: '$', category: "Premium", emoji: "🏢", location: city, grad: 'linear-gradient(135deg,#1E40AF,#3B82F6)', desc: `In the heart of the city.`, rating: 4.7, reviews: 90, host: 'Admin' }
                  ];
                } else {
                  list = [
                    { id: 107, name: `Cozy ${city} Inn`, price: 90, currency: '$', category: "Budget", emoji: "🏡", location: city, grad: 'linear-gradient(135deg,#16A34A,#22C55E)', desc: `Affordable and clean.`, rating: 4.5, reviews: 300, host: 'Admin' },
                    { id: 108, name: `${city} Backpackers`, price: 40, currency: '$', category: "Budget", emoji: "🎒", location: city, grad: 'linear-gradient(135deg,#F59E0B,#FBBF24)', desc: `Great community vibes.`, rating: 4.4, reviews: 500, host: 'Admin' }
                  ];
                }
                return list.map(h => (
                  <PropertyCard
                    key={h.id} h={h} onBook={setBookModal}
                    onView={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + ' in ' + (h.location || searchedCity))}`, '_blank')}
                    viewLabel="Directions"
                    wishlisted={wishlist.includes(h.id)}
                    onWishlist={toggleWishlist}
                  />
                ))
              })()}
            </div>
          </>
        )}
      </div>

      {/* Booking Modal */}
      <Modal open={!!bookModal} onClose={() => setBookModal(null)} title={`Book · ${bookModal?.name}`}
        footer={<><button className="btn btn-ghost" onClick={() => setBookModal(null)}>Cancel</button><button className="btn btn-orange" onClick={confirmBook}>Confirm Booking</button></>}>
        {bookModal && (
          <>
            <div style={{ background: '#F8FAFC', borderRadius: '10px', padding: '12px 14px', marginBottom: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: bookModal.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>{bookModal.emoji}</div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '14px' }}>{bookModal.name}</div>
                <div style={{ fontSize: '12px', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={11} />{bookModal.location}</div>
              </div>
            </div>
            <div className="row-2" style={{ marginBottom: '14px' }}>
              <div className="fgrp"><label>Check-in Date</label><input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} /></div>
              <div className="fgrp"><label>Check-out Date</label><input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} /></div>
            </div>
            <div className="fgrp" style={{ marginBottom: '14px' }}><label>Guests</label>
              <select value={guests} onChange={e => setGuests(e.target.value)}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
              </select>
            </div>
            <div className="fgrp" style={{ marginBottom: '16px' }}><label>Special Requests (optional)</label><textarea rows={2} placeholder="Dietary needs, accessibility, special occasion…" /></div>
            <div style={{ background: '#F8FAFC', borderRadius: '10px', padding: '14px 16px', border: '1px solid #E2E8F0' }}>
              <div className="fbet" style={{ fontSize: '13px', color: '#475569', marginBottom: '7px' }}>
                <span>{bookModal.currency}{bookModal.price.toLocaleString()} × {checkIn && checkOut ? Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))) : 3} nights</span>
                <span>{bookModal.currency}{(bookModal.price * (checkIn && checkOut ? Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))) : 3)).toLocaleString()}</span>
              </div>
              <div className="fbet" style={{ fontSize: '13px', color: '#475569', marginBottom: '7px' }}>
                <span>Platform fee (8%)</span>
                <span>{bookModal.currency}{Math.round(bookModal.price * 3 * 0.08).toLocaleString()}</span>
              </div>
              <div className="fbet" style={{ fontWeight: '700', color: '#000000', borderTop: '1px solid #E2E8F0', paddingTop: '10px', marginTop: '4px' }}>
                <span>Total</span>
                <span style={{ color: '#EA580C', fontSize: '18px' }}>{bookModal.currency}{(bookModal.price * 3 + Math.round(bookModal.price * 3 * 0.08)).toLocaleString()}</span>
              </div>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}

/* ── SEARCH BY PLACE ── */
function SearchByPlace() {
  const { listings, attractions } = useApp()
  const [q, setQ] = useState('')
  const [searched, setSearched] = useState(false)
  const [results, setResults] = useState({ stays: [], places: [] })
  const [mapCenter, setMapCenter] = useState([20, 0])
  const [mapZoom, setMapZoom] = useState(2)
  const [showMap, setShowMap] = useState(false)
  const [selPlaceCategory, setSelPlaceCategory] = useState(null)
  const [selStayCategory, setSelStayCategory] = useState(null)

  const doSearch = async (searchQuery) => {
    const termToSearch = typeof searchQuery === 'string' ? searchQuery : q;
    if (!termToSearch.trim()) return
    const term = termToSearch.trim().toLowerCase()

    let stays = listings.filter(l =>
      l.location.toLowerCase().includes(term) ||
      l.country.toLowerCase().includes(term) ||
      l.name.toLowerCase().includes(term) ||
      l.continent.toLowerCase().includes(term)
    )
    let places = attractions.filter(a =>
      a.location.toLowerCase().includes(term) ||
      a.country.toLowerCase().includes(term) ||
      a.name.toLowerCase().includes(term) ||
      a.continent.toLowerCase().includes(term)
    )

    if (stays.length === 0 && places.length === 0) {
      const city = termToSearch.trim().charAt(0).toUpperCase() + termToSearch.trim().slice(1);
      stays = [
        { id: Math.floor(Math.random() * 10000) + 9000, name: `Luxury Stay in ${city}`, category: 'Top Rated', location: city },
        { id: Math.floor(Math.random() * 10000) + 9001, name: `${city} Heritage Resort`, category: 'Premier', location: city },
        { id: Math.floor(Math.random() * 10000) + 9002, name: `Boutique ${city} Inn`, category: 'Comfort', location: city }
      ];
      places = [
        { id: Math.floor(Math.random() * 10000) + 9000, name: `${city} Landmarks`, desc: `Historical and cultural center points.`, location: city },
        { id: Math.floor(Math.random() * 10000) + 9001, name: `${city} Museums`, desc: `Art, history, and local heritage hubs.`, location: city },
        { id: Math.floor(Math.random() * 10000) + 9002, name: `Scenic ${city} Parks`, desc: `Natural beauty and outdoor public spaces.`, location: city },
        { id: Math.floor(Math.random() * 10000) + 9003, name: `${city} Local Market`, desc: `Authenticated local shopping experience.`, location: city }
      ];
    }

    let cLat = 20;
    let cLon = 0;
    let nZoom = 2;

    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(term)}`);
      const data = await res.json();
      if (data && data.length > 0) {
        cLat = parseFloat(data[0].lat);
        cLon = parseFloat(data[0].lon);
        nZoom = data[0].type === 'city' ? 12 : 5;
      }
    } catch (err) {
      // ignore
    }

    const sMap = stays.map(s => ({ ...s, lat: cLat + (Math.random() - 0.5) * 0.08, lng: cLon + (Math.random() - 0.5) * 0.08 }));
    const pMap = places.map(p => ({ ...p, lat: cLat + (Math.random() - 0.5) * 0.08, lng: cLon + (Math.random() - 0.5) * 0.08 }));

    setMapCenter([cLat, cLon]);
    setMapZoom(nZoom);
    setResults({ stays: sMap, places: pMap })
    setSearched(true)
    setShowMap(false) // always reset to Wayfinder split-pane view first
    setSelPlaceCategory(null)
    setSelStayCategory(null)
  }

  // MAP VIEW (Photo 2)
  if (showMap) {
    return (
      <div style={{ display: 'flex', height: '100vh', width: '100vw', position: 'fixed', top: 0, left: 0, zIndex: 9999, background: '#fff' }}>
        <div style={{ width: '420px', display: 'flex', flexDirection: 'column', borderRight: '1px solid #E2E8F0', background: '#F8FAFC' }}>
          <div style={{ padding: '20px', borderBottom: '1px solid #E2E8F0', background: '#fff' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <button onClick={() => setShowMap(false)} style={{ background: 'transparent', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#64748B' }}>←</button>
              <div style={{ flex: 1, background: '#F1F5F9', borderRadius: '8px', padding: '10px 16px', display: 'flex', gap: '8px', border: '1px solid #CBD5E1' }}>
                <span style={{ color: '#64748B' }}><Search size={16} /></span>
                <input value={q} readOnly style={{ background: 'transparent', border: 'none', outline: 'none', width: '100%', fontWeight: '600', color: '#000000' }} />
              </div>
            </div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#64748B', marginTop: '16px' }}>
              Maps displaying <span style={{ color: '#2563EB' }}>{results.stays.length} stays</span> and <span style={{ color: '#16A34A' }}>{results.places.length} attractions</span>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
            {results.stays.map(s => (
              <div key={s.id} style={{ display: 'flex', gap: '16px', borderBottom: '1px solid #E2E8F0', paddingBottom: '16px', marginBottom: '16px' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '8px', background: s.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', flexShrink: 0 }}>{s.emoji}</div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ fontSize: '16px', fontWeight: '800', color: '#000000', lineHeight: '1.2' }}>{s.name}</div>
                  <div style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', fontWeight: '500' }}>{s.rating} ⭐ • {s.category}</div>
                  <div style={{ fontSize: '18px', color: '#EA580C', fontWeight: '800', marginTop: '10px' }}>{s.price}{s.currency} <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>/ night</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          <MapContainer center={mapCenter} zoom={mapZoom} style={{ height: '100%', width: '100%' }}>
            <MapUpdater center={mapCenter} zoom={mapZoom} />
            <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {results.stays.map(s => (
              <Marker key={`s-${s.id}`} position={[s.lat, s.lng]}>
                <Popup>
                  <div style={{ fontSize: '13.5px', fontWeight: '800', fontFamily: "'Inter', sans-serif" }}>{s.name}</div>
                  <div style={{ fontSize: '14px', color: '#EA580C', fontWeight: '800', marginTop: '6px' }}>{s.price}{s.currency} <span style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '500' }}>/ night</span></div>
                </Popup>
              </Marker>
            ))}
            {results.places.map(p => (
              <Marker key={`p-${p.id}`} position={[p.lat, p.lng]}>
                <Popup>
                  <div style={{ fontSize: '13.5px', fontWeight: '800', fontFamily: "'Inter', sans-serif" }}>{p.emoji} {p.name}</div>
                  <div style={{ fontSize: '12px', color: '#F59E0B', fontWeight: '700', marginTop: '6px' }}>⭐ {p.rating}</div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    )
  }

  // WAYFINDER LAYOUT (Photo 1)
  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', position: 'fixed', top: 0, left: 0, zIndex: 9999, background: '#fff' }}>
      {/* LEFT PANE */}
      <div style={{ width: '380px', background: '#0a100d', display: 'flex', flexDirection: 'column', padding: '40px 30px', color: '#fff' }}>
        <div onClick={() => window.location.reload()} style={{ fontSize: '28px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <span style={{ color: '#06B6D4' }}>⚡</span> Wayfinder
        </div>

        <div style={{ marginTop: '120px' }}>
          <div style={{ background: '#1c241f', borderRadius: '12px', border: '1px solid #06B6D4', display: 'flex', alignItems: 'center', padding: '0 16px' }}>
            <input
              value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && doSearch(q)}
              placeholder="Search destination..."
              style={{ flex: 1, background: 'transparent', border: 'none', color: '#fff', height: '60px', outline: 'none', fontSize: '18px' }}
            />
            <button onClick={() => doSearch(q)} style={{ background: '#06B6D4', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
              <span style={{ fontSize: '16px' }}>→</span>
            </button>
          </div>
        </div>

        <div style={{ marginTop: 'auto', background: '#1c241f', padding: '16px', borderRadius: '12px', color: '#88989e', fontSize: '12px', lineHeight: '1.6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#06B6D4', fontWeight: '600', marginBottom: '8px' }}>
            <span style={{ fontSize: '16px' }}>✨</span> AI-Engine Active
          </div>
          {searched ? `Discovering exactly ${results.places.length} attractions and ${results.stays.length} stays for any destination.` : "Enter a destination to start discovering exactly what you need."}
        </div>
      </div>

      {/* RIGHT PANE */}
      <div style={{ flex: 1, padding: '40px 80px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', gap: '60px', fontWeight: '700', color: '#4c3496', marginBottom: '60px', alignItems: 'center', fontSize: '14px' }}>
          <span style={{ textDecoration: 'underline', cursor: 'pointer', textUnderlineOffset: '6px' }} onClick={() => window.location.reload()}>Dashboard</span>
          <span style={{ cursor: 'pointer', color: '#0a100d' }}>Discover</span>
          <span style={{ cursor: 'pointer', color: '#4c3496' }}>Host</span>
          <span style={{ border: '1px solid #E2E8F0', padding: '8px 20px', borderRadius: '99px', cursor: 'pointer', color: '#0a100d' }}>Admin Console</span>
          <div style={{ marginLeft: 'auto', background: '#0a100d', color: '#fff', padding: '12px 30px', borderRadius: '99px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={16} /> Account
          </div>
        </div>

        {searched ? (
          <>
            <div style={{ fontSize: '24px', color: '#64748B', marginBottom: '50px', letterSpacing: '-0.5px' }}>
              Exploring the hidden gems and local wonders of <strong style={{ color: '#000000' }}>{q}</strong>.
            </div>

            <div style={{ display: 'flex', gap: '60px', alignItems: 'flex-start' }}>
              {/* ATTRACTIONS COL */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '22px', fontWeight: '800', color: '#000000' }}>
                    <span style={{ color: '#06B6D4' }}>🧭</span> {selPlaceCategory ? selPlaceCategory : 'Tourist Places'}
                  </div>
                  {selPlaceCategory && <button className="btn btn-outline btn-sm" onClick={() => setSelPlaceCategory(null)}>Back</button>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {!selPlaceCategory ? results.places.map((p, i) => (
                    <div
                      key={`p-${p.id}`} onClick={() => setSelPlaceCategory(p.name)}
                      style={{ cursor: 'pointer', display: 'flex', background: '#F8FAFC', padding: '30px', borderRadius: '16px', gap: '24px', alignItems: 'center', border: '1px solid transparent', transition: 'all 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = '#06B6D4'} onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
                    >
                      <div style={{ fontSize: '40px', fontWeight: '900', color: '#E2E8F0', flexShrink: 0 }}>0{i + 1}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '18px', fontWeight: '800', color: '#000000', marginBottom: '6px' }}>{p.name}</div>
                        <div style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>{p.desc}</div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexShrink: 0 }}>
                        <button style={{ border: '1px solid #06B6D4', color: '#06B6D4', background: 'transparent', padding: '10px 20px', borderRadius: '8px', fontSize: '11px', fontWeight: '800', cursor: 'pointer' }}>EXPLORE</button>
                      </div>
                    </div>
                  )) : (() => {
                    const c = q.charAt(0).toUpperCase() + q.slice(1);
                    const subList = [
                      { id: 201, name: `${c} Central ${selPlaceCategory.includes('Museum') ? 'Gallery' : 'Plaza'}`, desc: `Top rated spot.`, rating: 4.8 },
                      { id: 202, name: `Historic ${selPlaceCategory.includes('Market') ? 'Bazaar' : 'Site'}`, desc: `A must visit.`, rating: 4.7 }
                    ];
                    return subList.map((p, i) => (
                      <div key={`sp-${p.id}`} style={{ display: 'flex', background: '#fff', border: '1px solid #E2E8F0', padding: '24px', borderRadius: '16px', gap: '20px', alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '16px', fontWeight: '800', color: '#000000', marginBottom: '4px' }}>{p.name}</div>
                          <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '8px' }}>{p.desc}</div>
                          <div style={{ fontSize: '12px', fontWeight: '700', color: '#F59E0B' }}>⭐ {p.rating}</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
                          <button onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ' in ' + q)}`, '_blank')} style={{ border: '1px solid #000000', background: 'transparent', padding: '8px 16px', borderRadius: '8px', fontSize: '11px', fontWeight: '800', cursor: 'pointer', color: '#000000' }}>DIRECTIONS</button>
                          <button onClick={() => alert(`Local guide request sent for ${p.name}!`)} style={{ border: 'none', background: '#16A34A', color: '#fff', padding: '8px 16px', borderRadius: '8px', fontSize: '11px', fontWeight: '800', cursor: 'pointer' }}>BOOK GUIDE</button>
                        </div>
                      </div>
                    ))
                  })()}
                  {!selPlaceCategory && results.places.length === 0 && <div style={{ color: '#64748B' }}>No tourist places found.</div>}
                </div>
              </div>

              {/* STAYS COL */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '22px', fontWeight: '800', color: '#000000' }}>
                    <span style={{ color: '#06B6D4' }}>🏡</span> {selStayCategory ? selStayCategory : 'Available Stays'}
                  </div>
                  {selStayCategory && <button className="btn btn-outline btn-sm" onClick={() => setSelStayCategory(null)}>Back</button>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {!selStayCategory ? results.stays.map((s, i) => (
                    <div
                      key={`stay-${s.id}`} onClick={() => setSelStayCategory(s.name)}
                      style={{ cursor: 'pointer', display: 'flex', background: '#F8FAFC', padding: '30px', borderRadius: '16px', gap: '24px', alignItems: 'center', border: '1px solid transparent', transition: 'all 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = '#06B6D4'} onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
                    >
                      <div style={{ fontSize: '40px', fontWeight: '900', color: '#E2E8F0', flexShrink: 0 }}>0{i + 1}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '18px', fontWeight: '800', color: '#000000', marginBottom: '6px' }}>{s.name}</div>
                        <div style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.5' }}>{s.category} • {s.price ? s.price : Math.floor(Math.random() * 200) + 50}{s.currency || '$'} / night</div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexShrink: 0 }}>
                        <button style={{ border: '1px solid #06B6D4', color: '#06B6D4', background: 'transparent', padding: '10px 20px', borderRadius: '8px', fontSize: '11px', fontWeight: '800', cursor: 'pointer' }}>VIEW HOTELS</button>
                      </div>
                    </div>
                  )) : (() => {
                    const c = q.charAt(0).toUpperCase() + q.slice(1);
                    const subList = [
                      { id: 301, name: `${selStayCategory.split(' ')[0]} ${c} Resort`, price: 290, rating: 4.9 },
                      { id: 302, name: `${c} Boutique ${selStayCategory.split(' ')[1] || 'Inn'}`, price: 150, rating: 4.7 }
                    ];
                    return subList.map((s, i) => (
                      <div key={`ss-${s.id}`} style={{ display: 'flex', background: '#fff', border: '1px solid #E2E8F0', padding: '24px', borderRadius: '16px', gap: '20px', alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '4px' }}>{s.name}</div>
                          <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '8px' }}>Excellent Stay</div>
                          <div style={{ fontSize: '15px', fontWeight: '800', color: '#EA580C' }}>${s.price} <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>/ night</span></div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                          <button onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name + ' in ' + q)}`, '_blank')} style={{ border: '1px solid #0F172A', background: 'transparent', padding: '8px 16px', borderRadius: '8px', fontSize: '11px', fontWeight: '800', cursor: 'pointer', color: '#0F172A' }}>DIRECTIONS</button>
                        </div>
                      </div>
                    ))
                  })()}
                  {!selStayCategory && results.stays.length === 0 && <div style={{ color: '#64748B' }}>No stays found.</div>}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div style={{ marginTop: '140px', fontSize: '28px', color: '#94A3B8', fontWeight: '700', letterSpacing: '-0.5px', textAlign: 'center' }}>
            No destination selected.
          </div>
        )}
      </div>
    </div>
  )
}

/* ── ATTRACTIONS ── */
function AttractionsPage() {
  const { attractions } = useApp()
  const [cont, setCont] = useState('All')
  const fl = cont === 'All' ? attractions : attractions.filter(a => a.continent === cont)
  return (
    <>
      <Topbar title="Tourist Attractions" sub="Must-visit places across every continent" />
      <div className="page afu">
        <div className="fbar">
          {['All', 'Asia', 'Europe', 'South America', 'Africa', 'North America', 'Oceania'].map(c => (
            <button key={c} className={`fb${cont === c ? ' on' : ''}`} onClick={() => setCont(c)}>{c}</button>
          ))}
        </div>
        <div className="g2">
          {fl.map(a => (
            <div key={a.id} className="card" style={{ overflow: 'hidden', transition: 'all 0.22s', cursor: 'pointer' }}>
              <div style={{ background: 'linear-gradient(135deg,#0F3D2E,#1B7A5A)', padding: '24px', display: 'flex', gap: '14px', alignItems: 'flex-start', position: 'relative' }}>
                <div style={{ fontSize: '48px', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.2))' }}>{a.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '19px', color: '#fff', fontWeight: '700', marginBottom: '4px' }}>{a.name}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={11} />{a.location}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', alignItems: 'flex-end', flexShrink: 0 }}>
                  <span className="badge bg-blue" style={{ fontSize: '10px' }}>{a.category}</span>
                  <span style={{ fontSize: '10px', fontWeight: '600', color: 'rgba(255,255,255,0.45)' }}>{a.continent}</span>
                </div>
              </div>
              <div style={{ padding: '16px 18px' }}>
                <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.6', marginBottom: '12px' }}>{a.desc}</p>
                <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', flexWrap: 'wrap' }}>
                  <Stars rating={a.rating} />
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12.5px', color: '#94A3B8' }}><Clock size={12} />Best: {a.bestTime}</span>
                </div>
                <div style={{ background: '#F0FDF4', borderRadius: '8px', padding: '10px 13px', borderLeft: '3px solid #16A34A' }}>
                  <div style={{ fontSize: '10px', fontWeight: '700', color: '#15803D', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '3px' }}>💡 Local Tip</div>
                  <p style={{ fontSize: '12px', color: '#166534', lineHeight: '1.5' }}>{a.tip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

/* ── BOOK A GUIDE ── */
function BookGuide() {
  const { guideRequests, addGuideBooking, user } = useApp()
  const approved = guideRequests.filter(r => r.status === 'approved')
  const [sel, setSel] = useState(null)
  const [bookModal, setBookModal] = useState(null)
  const [date, setDate] = useState('')
  const [duration, setDuration] = useState('Full Day')
  const [done, setDone] = useState(false)

  const GUIDES_DATA = [
    { id: 2, name: 'Sofia Andersen', location: 'Tromsø, Norway', specs: ['Northern Lights', 'Arctic Safari', 'Fjord Photography'], rating: 4.9, reviews: 187, langs: ['English', 'Norwegian', 'German'], price: 150, currency: '$', bio: "12 years chasing the aurora. I know exactly where and when to find it.", available: true },
    { id: 9, name: 'Ravi Kumar', location: 'Ooty, Tamil Nadu, India', specs: ['Tea Garden Treks', 'Nilgiri Wildlife', 'Photography'], rating: 4.9, reviews: 156, langs: ['English', 'Tamil', 'Hindi'], price: 800, currency: '₹', bio: "Born on a tea estate. I know every trail in the Nilgiris for 14 years.", available: true },
  ]
  const approvedIds = approved.map(r => r.id)
  const allGuides = GUIDES_DATA.filter(g => approvedIds.includes(g.id) || g.id === 2 || g.id === 9)

  const confirmBook = (g) => {
    addGuideBooking({ tourist: user?.name || 'Tourist', touristId: user?.id || 99, guideId: g.id, guide: g.name, location: g.location, date: date || 'TBD', duration, total: `${g.currency}${g.price}` })
    setBookModal(null)
    setDone(true)
    setTimeout(() => setDone(false), 4000)
  }

  return (
    <>
      <Topbar title="Book a Local Guide" sub="Expert guides approved by our platform admin" />
      <div className="page afu">
        {done && <Alert type="green"><Check size={15} />Guide booking submitted! The guide will confirm shortly.</Alert>}
        <Alert type="blue">
          <Shield size={14} style={{ display: 'inline', marginRight: '4px' }} />
          All guides shown here are verified and approved by our Admin team. Only approved guides can be booked.
        </Alert>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {allGuides.map(g => (
            <div key={g.id} className="card card-p">
              <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
                <div style={{ width: '72px', height: '72px', borderRadius: '16px', background: 'linear-gradient(135deg,#16A34A,#22C55E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '20px', color: '#fff', flexShrink: 0 }}>
                  {g.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="fbet mb4">
                    <div>
                      <div style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>{g.name}</div>
                      <div style={{ fontSize: '12.5px', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}><MapPin size={11} />{g.location}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#EA580C' }}>{g.currency}{g.price}</div>
                      <div style={{ fontSize: '11px', color: '#94A3B8' }}>/day</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.6', marginBottom: '12px' }}>{g.bio}</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {g.specs.map(s => <span key={s} className="pill">{s}</span>)}
                  </div>
                  <div className="fbet">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                      <Stars rating={g.rating} />
                      <span style={{ fontSize: '12.5px', color: '#94A3B8' }}>({g.reviews} reviews)</span>
                      <div style={{ display: 'flex', gap: '5px' }}>
                        {g.langs.map(l => <span key={l} className="badge bg-blue" style={{ fontSize: '10px' }}>{l}</span>)}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexShrink: 0 }}>
                      <span className="badge bg-green">✓ Verified Guide</span>
                      <button className="btn btn-orange btn-sm" onClick={() => setBookModal(g)}>Book Guide</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {allGuides.length === 0 && (
            <div className="empty">
              <div className="empty-ico">🧭</div>
              <h3>No approved guides yet</h3>
              <p>Guides are being reviewed by the admin. Check back soon!</p>
            </div>
          )}
        </div>
      </div>

      <Modal open={!!bookModal} onClose={() => setBookModal(null)} title={`Book Guide: ${bookModal?.name}`}
        footer={<><button className="btn btn-ghost" onClick={() => setBookModal(null)}>Cancel</button><button className="btn btn-orange" onClick={() => confirmBook(bookModal)}>Confirm Booking</button></>}>
        {bookModal && (
          <>
            <div className="fgrp"><label>Date *</label><input type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
            <div className="fgrp"><label>Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)}>
                <option>Half Day (4 hrs)</option>
                <option>Full Day (8 hrs)</option>
                <option>2 Days</option>
                <option>3 Days</option>
              </select>
            </div>
            <div className="fgrp"><label>Special Requests</label><textarea rows={2} placeholder="Any specific places you want to visit…" /></div>
            <div style={{ background: '#F8FAFC', borderRadius: '10px', padding: '13px 15px', border: '1px solid #E2E8F0' }}>
              <div className="fbet" style={{ fontWeight: '700', color: '#0F172A' }}>
                <span>Guide Fee ({duration})</span>
                <span style={{ color: '#EA580C', fontSize: '17px' }}>{bookModal.currency}{bookModal.price}</span>
              </div>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}

/* ── MY BOOKINGS ── */
/* ── MY BOOKINGS ── */
function TouristBookings() {
  const { bookings, guideBookings, listings, user, addReview } = useApp()
  const [tab, setTab] = useState('stays')
  const [reviewModal, setReviewModal] = useState(null)
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [done, setDone] = useState(false)

  const myStays = bookings.filter(b => b.tourist === user?.name)
  const myGuides = guideBookings.filter(b => b.tourist === user?.name)

  const submitReview = () => {
    addReview({
      tourist: user?.name,
      rating: reviewRating,
      text: reviewText,
      targetName: reviewModal.type === 'stay' ? reviewModal.data.homestay : reviewModal.data.guide,
      type: reviewModal.type
    })
    setReviewModal(null)
    setReviewText('')
    setReviewRating(5)
    setDone(true)
    setTimeout(() => setDone(false), 3000)
  }

  return (
    <>
      <Topbar title="My Bookings" sub="Track all your travel reservations" />
      <div className="page afu">
        {done && <Alert type="green"><Check size={15} /> Your review was submitted successfully and can be viewed by the host/guide and admin!</Alert>}
        <div className="tabs">
          <button className={`tab${tab === 'stays' ? ' on' : ''}`} onClick={() => setTab('stays')}>Homestay Bookings ({myStays.length})</button>
          <button className={`tab${tab === 'guides' ? ' on' : ''}`} onClick={() => setTab('guides')}>Guide Bookings ({myGuides.length})</button>
        </div>
        {tab === 'stays' && (
          myStays.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {myStays.map(b => {
                const h = listings.find(l => l.name === b.homestay)
                return (
                  <div key={b.id} className="card card-p" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    {h && <div style={{ width: '70px', height: '70px', borderRadius: '12px', background: h.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', flexShrink: 0 }}>{h.emoji}</div>}
                    <div style={{ flex: 1 }}>
                      <div className="fbet mb4">
                        <strong style={{ fontSize: '15px' }}>{b.homestay}</strong>
                        <span className={`badge ${b.status === 'confirmed' ? 'bg-green' : b.status === 'pending' ? 'bg-amber' : b.status === 'completed' ? 'bg-blue' : 'bg-red'}`}>{b.status}</span>
                      </div>
                      {h && <div style={{ fontSize: '12px', color: '#94A3B8', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}><Globe size={11} />{h.country} · {h.continent}</div>}
                      <div style={{ display: 'flex', gap: '18px', fontSize: '12.5px', color: '#94A3B8' }}>
                        <span>📅 {b.checkIn} → {b.checkOut}</span>
                        <span>👤 {b.guests} guests</span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#EA580C' }}>{b.total}</div>
                      <div style={{ fontSize: '11px', color: '#94A3B8', fontFamily: 'monospace', marginTop: '3px' }}>{b.id}</div>
                      {(b.status === 'completed' || b.status === 'confirmed') && (
                        <button className="btn btn-outline btn-sm" onClick={() => setReviewModal({ type: 'stay', data: b })}>Write Review</button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="empty"><div className="empty-ico">🏡</div><h3>No bookings yet</h3><p>Discover and book a homestay to see it here.</p></div>
          )
        )}
        {tab === 'guides' && (
          myGuides.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {myGuides.map(b => (
                <div key={b.id} className="card card-p" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ width: '70px', height: '70px', borderRadius: '12px', background: 'linear-gradient(135deg,#16A34A,#22C55E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '22px', color: '#fff', flexShrink: 0 }}>
                    {b.guide.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="fbet mb4">
                      <strong style={{ fontSize: '15px' }}>{b.guide}</strong>
                      <span className={`badge ${b.status === 'confirmed' ? 'bg-green' : 'bg-amber'}`}>{b.status}</span>
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#94A3B8' }}>📍 {b.location} · 📅 {b.date} · ⏱ {b.duration}</div>
                  </div>
                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <div style={{ fontSize: '19px', fontWeight: '800', color: '#EA580C' }}>{b.total}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', fontFamily: 'monospace', marginTop: '3px' }}>{b.id}</div>
                    {(b.status === 'completed' || b.status === 'confirmed') && (
                      <button className="btn btn-outline btn-sm" onClick={() => setReviewModal({ type: 'guide', data: b })}>Write Review</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty"><div className="empty-ico">🧭</div><h3>No guide bookings yet</h3><p>Book a verified local guide to enhance your trip.</p></div>
          )
        )}
      </div>

      <Modal open={!!reviewModal} onClose={() => setReviewModal(null)} title={`Write an Experience Review`}
        footer={<><button className="btn btn-ghost" onClick={() => setReviewModal(null)}>Cancel</button><button className="btn btn-orange" onClick={submitReview}>Submit Review</button></>}>
        {reviewModal && (
          <>
            <div style={{ marginBottom: '16px', fontWeight: '600', color: '#334155' }}>
              Review for: <span style={{ color: '#EA580C' }}>{reviewModal.type === 'stay' ? reviewModal.data.homestay : reviewModal.data.guide}</span>
            </div>
            <div className="fgrp">
              <label>Rating (1-5)</label>
              <select value={reviewRating} onChange={e => setReviewRating(parseInt(e.target.value))}>
                {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}
              </select>
            </div>
            <div className="fgrp">
              <label>Your Experience</label>
              <textarea rows={4} value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Write about your experience, what you liked, and what could be improved..." />
            </div>
          </>
        )}
      </Modal>
    </>
  )
}

/* ── WISHLIST ── */
function WishlistPage() {
  const { listings, wishlist, toggleWishlist } = useApp()
  const saved = listings.filter(l => wishlist.includes(l.id))
  return (
    <>
      <Topbar title="My Wishlist" sub={`${saved.length} saved stays`} />
      <div className="page afu">
        {saved.length > 0 ? (
          <div className="g3">
            {saved.map(h => <PropertyCard key={h.id} h={h} onBook={() => { }} onView={() => { }} wishlisted={true} onWishlist={toggleWishlist} />)}
          </div>
        ) : (
          <div className="empty">
            <div className="empty-ico">❤️</div>
            <h3>Your wishlist is empty</h3>
            <p>Tap the heart on any homestay to save it here.</p>
          </div>
        )}
      </div>
    </>
  )
}
