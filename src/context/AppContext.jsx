import React, { createContext, useContext, useState, useEffect } from 'react'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

// Simulated DB state
const initGuideRequests = [
  { id: 1, name: 'Ravi Kumar', email: 'ravi@gmail.com', location: 'Ooty, Tamil Nadu, India', specialties: 'Tea Garden Treks, Nilgiri Wildlife', experience: '14 years', status: 'pending', appliedOn: '2025-04-01' },
  { id: 2, name: 'Sofia Andersen', email: 'sofia@gmail.com', location: 'Tromsø, Norway', specialties: 'Northern Lights, Arctic Safari', experience: '12 years', status: 'approved', appliedOn: '2025-03-20' },
  { id: 3, name: 'Carlos Mendoza', email: 'carlos@gmail.com', location: 'Cusco, Peru', specialties: 'Inca Trail, Sacred Valley', experience: '8 years', status: 'pending', appliedOn: '2025-04-05' },
  { id: 4, name: 'Isabella Rossi', email: 'isabella@gmail.com', location: 'Florence, Italy', specialties: 'Wine Tours, Renaissance Art', experience: '6 years', status: 'rejected', appliedOn: '2025-03-15' },
]

const initListings = [
  { id: 1, name: 'Nilgiri Heritage Cottage', host: 'Priya Sharma', hostId: 2, location: 'Ooty, Tamil Nadu, India', country: 'India', continent: 'Asia', price: 2400, currency: '₹', rating: 4.9, reviews: 87, category: 'Heritage', amenities: ['WiFi', 'Breakfast', 'Garden', 'Parking', 'AC'], desc: 'A beautifully restored colonial-era cottage in the misty Nilgiri hills. Wake up to panoramic views of tea gardens.', available: true, emoji: '🏡', grad: 'linear-gradient(135deg,#1B4D3E,#2E7D5A)', guests: 4, beds: 2, status: 'active' },
  { id: 2, name: 'Kyoto Machiya Townhouse', host: 'Yuki Tanaka', hostId: 3, location: 'Gion, Kyoto, Japan', country: 'Japan', continent: 'Asia', price: 95, currency: '$', rating: 4.9, reviews: 214, category: 'Cultural', amenities: ['WiFi', 'Tea Ceremony', 'Tatami Rooms', 'Garden'], desc: 'A lovingly restored 100-year-old wooden townhouse in the historic Gion district.', available: true, emoji: '🏯', grad: 'linear-gradient(135deg,#7B1F4E,#B5426A)', guests: 4, beds: 2, status: 'active' },
  { id: 3, name: 'Bali Rice Terrace Villa', host: 'Made Wijaya', hostId: 4, location: 'Ubud, Bali, Indonesia', country: 'Indonesia', continent: 'Asia', price: 55, currency: '$', rating: 4.8, reviews: 341, category: 'Nature', amenities: ['WiFi', 'Pool', 'Breakfast', 'Yoga'], desc: 'Open-air villa overlooking emerald rice terraces. Balinese spirituality meets jungle luxury.', available: true, emoji: '🌾', grad: 'linear-gradient(135deg,#0A3D2B,#1A7A50)', guests: 6, beds: 3, status: 'active' },
  { id: 4, name: 'Santorini Cliffside Casa', host: 'Elena Papadopoulos', hostId: 5, location: 'Oia, Santorini, Greece', country: 'Greece', continent: 'Europe', price: 320, currency: '$', rating: 5.0, reviews: 402, category: 'Luxury', amenities: ['WiFi', 'Infinity Pool', 'Sunset Terrace', 'Concierge'], desc: 'Iconic whitewashed casa carved into volcanic cliffs. The world-famous sunset, yours every night.', available: true, emoji: '🏛️', grad: 'linear-gradient(135deg,#1A3D7A,#2E6BBF)', guests: 4, beds: 2, status: 'active' },
  { id: 5, name: 'Tuscan Farmhouse Estate', host: 'Marco Bianchi', hostId: 6, location: 'Siena, Tuscany, Italy', country: 'Italy', continent: 'Europe', price: 210, currency: '$', rating: 4.8, reviews: 167, category: 'Nature', amenities: ['WiFi', 'Wine Cellar', 'Pool', 'Cooking Class'], desc: 'Sun-drenched stone farmhouse with vineyards rolling to the horizon.', available: false, emoji: '🍷', grad: 'linear-gradient(135deg,#5C2A0F,#A04A28)', guests: 8, beds: 4, status: 'active' },
  { id: 6, name: 'Serengeti Tented Camp', host: 'Amara Osei', hostId: 7, location: 'Serengeti, Tanzania', country: 'Tanzania', continent: 'Africa', price: 380, currency: '$', rating: 5.0, reviews: 89, category: 'Wildlife', amenities: ['Game Drives', 'Bush Dinners', 'Expert Guide', 'All-Inclusive'], desc: 'Luxury canvas camp at the heart of the Great Migration.', available: true, emoji: '🦁', grad: 'linear-gradient(135deg,#6B4A0A,#C48820)', guests: 2, beds: 1, status: 'active' },
  { id: 7, name: 'Marrakech Riad', host: 'Fatima Mansouri', hostId: 8, location: 'Medina, Marrakech, Morocco', country: 'Morocco', continent: 'Africa', price: 95, currency: '$', rating: 4.8, reviews: 298, category: 'Cultural', amenities: ['WiFi', 'Rooftop Pool', 'Hammam', 'Breakfast'], desc: '17th-century riad behind a plain Medina door. Inside: mosaic courtyards, rose-water fountains.', available: true, emoji: '🕌', grad: 'linear-gradient(135deg,#6B1A42,#B0326A)', guests: 6, beds: 3, status: 'active' },
  { id: 8, name: 'Scottish Highland Lodge', host: 'Hamish MacLeod', hostId: 9, location: 'Isle of Skye, Scotland, UK', country: 'United Kingdom', continent: 'Europe', price: 160, currency: '$', rating: 4.7, reviews: 98, category: 'Mountain', amenities: ['Fireplace', 'Loch Views', 'Whisky Bar', 'Hiking'], desc: 'Stone lodge beneath the Cuillin ridge. Highland hospitality with whisky evenings.', available: true, emoji: '🏔️', grad: 'linear-gradient(135deg,#2A3550,#4A5E8A)', guests: 6, beds: 3, status: 'active' },
  { id: 9, name: 'Amazon Treehouse Lodge', host: 'Ana Lima', hostId: 10, location: 'Manaus, Brazil', country: 'Brazil', continent: 'South America', price: 130, currency: '$', rating: 4.8, reviews: 112, category: 'Wildlife', amenities: ['Canopy Walk', 'River Safari', 'Wildlife Guide', 'Meals'], desc: 'Sleep 20m in the rainforest canopy. Howler monkeys and pink dolphins await.', available: true, emoji: '🌿', grad: 'linear-gradient(135deg,#062A18,#0F5C32)', guests: 4, beds: 2, status: 'active' },
  { id: 10, name: 'New Mexico Adobe Ranch', host: 'Maria Gonzalez', hostId: 11, location: 'Santa Fe, New Mexico, USA', country: 'USA', continent: 'North America', price: 175, currency: '$', rating: 4.7, reviews: 134, category: 'Heritage', amenities: ['WiFi', 'Horse Riding', 'Stargazing', 'Spa'], desc: 'Sun-baked adobe under the vast New Mexico sky. Ancient Pueblo ruins and star fields.', available: true, emoji: '🌵', grad: 'linear-gradient(135deg,#6B2E0A,#B05020)', guests: 6, beds: 3, status: 'active' },
  { id: 11, name: 'Kerala Backwater Houseboat', host: 'Rajan Nair', hostId: 12, location: 'Alleppey, Kerala, India', country: 'India', continent: 'Asia', price: 3200, currency: '₹', rating: 4.8, reviews: 312, category: 'Waterfront', amenities: ['WiFi', 'All Meals', 'Fishing', 'Ayurveda'], desc: 'Traditional kettuvallam drifting through palm-fringed backwaters.', available: true, emoji: '🛶', grad: 'linear-gradient(135deg,#0A3D3A,#1A7A72)', guests: 6, beds: 3, status: 'active' },
  { id: 12, name: 'Patagonia Wilderness Cabin', host: 'Carlos Romero', hostId: 13, location: 'Torres del Paine, Chile', country: 'Chile', continent: 'South America', price: 195, currency: '$', rating: 4.9, reviews: 76, category: 'Adventure', amenities: ['Fireplace', 'Glacier Views', 'Guided Hikes', 'Meals'], desc: 'Off-grid cabin at the edge of the world. Granite towers and calving glaciers.', available: true, emoji: '❄️', grad: 'linear-gradient(135deg,#0A2540,#0E5A96)', guests: 4, beds: 2, status: 'active' },
]

const initAttractions = [
  { id: 1, name: 'Meenakshi Amman Temple', location: 'Madurai, India', country: 'India', continent: 'Asia', category: 'Spiritual', rating: 4.9, desc: 'Magnificent 14-gopuram Dravidian temple, one of humanity\'s most intricate creations.', bestTime: 'Morning & Evening', emoji: '🛕', tip: 'Visit at 6 PM for the elephant procession.' },
  { id: 2, name: 'Fushimi Inari Shrine', location: 'Kyoto, Japan', country: 'Japan', continent: 'Asia', category: 'Spiritual', rating: 4.9, desc: '10,000 vermillion torii gates winding up a sacred cedar-forested mountain.', bestTime: 'Early Morning', emoji: '⛩️', tip: 'Head past the first hour — crowds thin and the forest deepens.' },
  { id: 3, name: 'Machu Picchu', location: 'Cusco, Peru', country: 'Peru', continent: 'South America', category: 'Heritage', rating: 5.0, desc: 'Lost Incan citadel on a cloud-shrouded Andean ridge.', bestTime: 'Sunrise', emoji: '🏔️', tip: 'Book Sun Gate hike 6 months ahead for the full panorama.' },
  { id: 4, name: 'Serengeti Great Migration', location: 'Serengeti, Tanzania', country: 'Tanzania', continent: 'Africa', category: 'Wildlife', rating: 5.0, desc: '1.5 million wildebeest stampeding across golden plains.', bestTime: 'June–September', emoji: '🦓', tip: 'Mara River crossing July–August is the most dramatic moment.' },
  { id: 5, name: 'Northern Lights, Tromsø', location: 'Tromsø, Norway', country: 'Norway', continent: 'Europe', category: 'Nature', rating: 4.9, desc: 'The aurora borealis blazing across Arctic skies.', bestTime: 'October–March', emoji: '🌌', tip: 'Drive 30km from city lights for the best views.' },
  { id: 6, name: 'Grand Canyon South Rim', location: 'Arizona, USA', country: 'USA', continent: 'North America', category: 'Nature', rating: 4.9, desc: 'One mile deep, 277 miles long, 6 million years old.', bestTime: 'Sunrise & Sunset', emoji: '🏜️', tip: 'Hike below the rim at dawn for extraordinary light on the strata.' },
  { id: 7, name: 'Colosseum', location: 'Rome, Italy', country: 'Italy', continent: 'Europe', category: 'Heritage', rating: 4.8, desc: 'The ancient world\'s greatest arena — 2,000 years on, still Rome\'s most powerful monument.', bestTime: 'Early Morning', emoji: '🏛️', tip: 'Book underground & arena floor combo. Skip-the-line essential.' },
  { id: 8, name: 'Taj Mahal', location: 'Agra, India', country: 'India', continent: 'Asia', category: 'Heritage', rating: 5.0, desc: 'A monument of love and perfection in white marble.', bestTime: 'Sunrise', emoji: '🕌', tip: 'Pre-book sunrise tickets. The predawn light turns marble pink, then gold.' },
  { id: 9, name: 'Great Barrier Reef', location: 'Queensland, Australia', country: 'Australia', continent: 'Oceania', category: 'Nature', rating: 4.9, desc: 'The world\'s largest living structure — 2,300km of coral.', bestTime: 'June–October', emoji: '🐠', tip: 'Liveaboard trips reach the outer reef. Stunning even snorkeling.' },
  { id: 10, name: 'Angkor Wat', location: 'Siem Reap, Cambodia', country: 'Cambodia', continent: 'Asia', category: 'Heritage', rating: 4.9, desc: 'The largest religious monument on Earth — Khmer civilization\'s masterpiece.', bestTime: 'Sunrise', emoji: '🛕', tip: 'Visit outer temples first at dawn — crowds miss Ta Prohm.' },
]

const initBookings = [
  { id: 'BK-001', touristId: 6, tourist: 'Arjun Mehta', homestay: 'Nilgiri Heritage Cottage', homestayId: 1, checkIn: '2025-04-10', checkOut: '2025-04-13', guests: 2, total: '₹7,200', status: 'confirmed', hostId: 2 },
  { id: 'BK-002', touristId: 7, tourist: 'Sarah Johnson', homestay: 'Santorini Cliffside Casa', homestayId: 4, checkIn: '2025-04-15', checkOut: '2025-04-18', guests: 2, total: '$960', status: 'pending', hostId: 5 },
  { id: 'BK-003', touristId: 7, tourist: 'Sarah Johnson', homestay: 'Bali Rice Terrace Villa', homestayId: 3, checkIn: '2025-04-05', checkOut: '2025-04-07', guests: 4, total: '$110', status: 'completed', hostId: 4 },
  { id: 'BK-004', touristId: 8, tourist: 'Emma Clarke', homestay: 'Scottish Highland Lodge', homestayId: 8, checkIn: '2025-04-20', checkOut: '2025-04-23', guests: 4, total: '$480', status: 'confirmed', hostId: 9 },
  { id: 'BK-005', touristId: 6, tourist: 'Arjun Mehta', homestay: 'Kerala Backwater Houseboat', homestayId: 11, checkIn: '2025-05-10', checkOut: '2025-05-12', guests: 2, total: '₹6,400', status: 'pending', hostId: 12 },
]

const initGuideBookings = [
  { id: 'GB-001', touristId: 7, tourist: 'Sarah Johnson', guideId: 2, guide: 'Sofia Andersen', location: 'Tromsø, Norway', date: '2025-04-18', duration: 'Full Day', total: '$150', status: 'confirmed' },
  { id: 'GB-002', touristId: 6, tourist: 'Arjun Mehta', guideId: 2, guide: 'Sofia Andersen', location: 'Tromsø, Norway', date: '2025-04-20', duration: 'Half Day', total: '$80', status: 'pending' },
]

const initUsers = [
  { id: 1, name: 'Admin Master', email: 'admin@staynearby.com', password: 'admin', role: 'Admin', status: 'active', joined: '2024-01-15', country: 'Global' },
  { id: 2, name: 'Primary Host', email: 'host@staynearby.com', password: 'host', role: 'Host', status: 'active', joined: '2024-02-20', country: 'Global' },
  { id: 6, name: 'Arjun Mehta', email: 'arjun@gmail.com', password: 'password', role: 'Tourist', status: 'active', joined: '2024-04-10', country: 'India' },
  { id: 7, name: 'Sarah Johnson', email: 'sarah@gmail.com', password: 'password', role: 'Tourist', status: 'active', joined: '2024-04-18', country: 'USA' },
  { id: 8, name: 'Emma Clarke', email: 'emma@gmail.com', password: 'password', role: 'Tourist', status: 'active', joined: '2024-05-02', country: 'UK' },
  { id: 9, name: 'Ravi Kumar', email: 'ravi@gmail.com', password: 'password', role: 'LocalGuide', status: 'active', joined: '2024-05-01', country: 'India' },
  { id: 10, name: 'Sofia Andersen', email: 'sofia@gmail.com', password: 'password', role: 'LocalGuide', status: 'active', joined: '2024-05-15', country: 'Norway' },
]

export function AppProvider({ children }) {
  const getLocal = (key, initial) => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initial;
  }
  const [user, setUser] = useState(() => getLocal('staynearby_currentUser', null))
  const [role, setRole] = useState(() => getLocal('staynearby_currentRole', null))

  const [listings, setListings] = useState(() => getLocal('staynearby_listings', initListings))
  const [attractions, setAttractions] = useState(() => getLocal('staynearby_attractions', initAttractions))
  const [bookings, setBookings] = useState(() => getLocal('staynearby_bookings', initBookings))
  const [guideBookings, setGuideBookings] = useState(() => getLocal('staynearby_guideBookings', initGuideBookings))
  const [guideRequests, setGuideRequests] = useState(() => getLocal('staynearby_guideRequests', initGuideRequests))
  const [users, setUsers] = useState(() => getLocal('staynearby_users', initUsers))

  const [messages, setMessages] = useState([
    { id: 1, from: 'Arjun Mehta', fromId: 6, toId: 2, text: 'Hi Priya, what time is check-in?', time: '2h ago', read: false },
    { id: 2, from: 'Sarah Johnson', fromId: 7, toId: 5, text: 'Is the pool heated in April?', time: '5h ago', read: true },
  ])
  const [wishlist, setWishlist] = useState([1, 4, 6])
  const [activeLogins, setActiveLogins] = useState(() => getLocal('staynearby_logins', []))
  const [globalReviews, setGlobalReviews] = useState(() => getLocal('staynearby_reviews', []))
  const [actionHistory, setActionHistory] = useState(() => getLocal('staynearby_history', []))
  const [touristExperiences, setTouristExperiences] = useState(() => getLocal('staynearby_experiences', []))

  useEffect(() => {
    localStorage.setItem('staynearby_users', JSON.stringify(users))
    localStorage.setItem('staynearby_logins', JSON.stringify(activeLogins))
    localStorage.setItem('staynearby_reviews', JSON.stringify(globalReviews))
    localStorage.setItem('staynearby_history', JSON.stringify(actionHistory))
    localStorage.setItem('staynearby_currentUser', JSON.stringify(user))
    localStorage.setItem('staynearby_currentRole', JSON.stringify(role))
    localStorage.setItem('staynearby_experiences', JSON.stringify(touristExperiences))
    localStorage.setItem('staynearby_listings', JSON.stringify(listings))
    localStorage.setItem('staynearby_attractions', JSON.stringify(attractions))
    localStorage.setItem('staynearby_bookings', JSON.stringify(bookings))
    localStorage.setItem('staynearby_guideBookings', JSON.stringify(guideBookings))
    localStorage.setItem('staynearby_guideRequests', JSON.stringify(guideRequests))
  }, [users, activeLogins, globalReviews, actionHistory, user, role, touristExperiences, listings, attractions, bookings, guideBookings, guideRequests])

  const logAction = (uName, uRole, actionStr) => {
    setActionHistory(prev => [{ id: Date.now() + Math.random(), user: uName, role: uRole, action: actionStr, time: new Date().toLocaleString() }, ...prev]);
  }

  const login = (r, u) => {
    setRole(r);
    setUser(u);
    setActiveLogins(prev => [{ id: Date.now(), user: u.name, role: r, time: new Date().toLocaleTimeString() }, ...prev]);
    logAction(u.name, r, 'Logged in to the platform');
  }
  const logout = () => { if(user) logAction(user.name, role, 'Logged out'); setRole(null); setUser(null) }

  // Guide request actions (admin)
  const approveGuide = (id) => {
    setGuideRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    logAction(user?.name, 'Admin', `Approved local guide ID: ${id}`);
  }
  const rejectGuide = (id) => setGuideRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r))

  // Listing actions
  const addListing = (l) => {
    setListings(prev => [...prev, { ...l, id: prev.length + 100, status: 'active', rating: 0, reviews: 0 }]);
    logAction(l.host, 'Host', `Added new property: ${l.name}`);
  }
  const removeListing = (id) => setListings(prev => prev.filter(l => l.id !== id))

  // Booking actions
  const addBooking = (b) => {
    setBookings(prev => [...prev, { ...b, id: `BK-${String(prev.length + 1).padStart(3, '0')}`, status: 'completed' }]);
    logAction(b.tourist, 'Tourist', `Booked a stay at ${b.homestay}`);
  }
  const updateBooking = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    logAction(user?.name, user?.role, `Updated booking ${id} status to ${status}`);
  }

  // Guide booking
  const addGuideBooking = (b) => {
    setGuideBookings(prev => [...prev, { ...b, id: `GB-${String(prev.length + 1).padStart(3, '0')}`, status: 'completed' }]);
    logAction(b.tourist, 'Tourist', `Booked local guide ${b.guide}`);
  }

  // Wishlist
  const toggleWishlist = (id) => setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])

  // User management
  const toggleUser = (id) => setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u))

  // Add attraction (guide)
  const addAttraction = (a) => setAttractions(prev => [...prev, { ...a, id: prev.length + 100, rating: 0 }])

  // Reviews
  const addReview = (rev) => {
    setGlobalReviews(prev => [{ ...rev, id: Date.now(), date: new Date().toLocaleDateString() }, ...prev]);
    logAction(rev.tourist, 'Tourist', `Left a review for ${rev.targetName}`);
  }

  // Experiences
  const addExperience = (exp) => {
    setTouristExperiences(prev => [{ id: Date.now(), tourist: user?.name, ...exp, date: new Date().toLocaleDateString() }, ...prev]);
    logAction(user?.name, 'Tourist', `Shared a travel experience: ${exp.title}`);
  }

  const value = {
    user, role, login, logout, activeLogins, globalReviews, addReview, actionHistory, logAction, touristExperiences, addExperience,
    registerUser: (userData) => {
      const newUser = { ...userData, id: users.length + 100, status: 'active', joined: new Date().toISOString().split('T')[0] }
      setUsers(prev => [...prev, newUser])
      return newUser
    },
    loginWithCredentials: (email, pwd) => {
      const u = users.find(x => x.email === email && (x.password === pwd || !x.password))
      if (u) {
        setRole(u.role)
        setUser(u)
        setActiveLogins(prev => [{ id: Date.now(), user: u.name, role: u.role, time: new Date().toLocaleTimeString() }, ...prev])
        logAction(u.name, u.role, 'Logged in to the platform');
        return true
      }
      return false
    },
    addGuideRequest: (req) => setGuideRequests(prev => [...prev, { ...req, id: prev.length + 100, status: 'pending', appliedOn: new Date().toISOString().split('T')[0] }]),
    listings, addListing, removeListing,
    attractions, addAttraction,
    bookings, addBooking, updateBooking,
    guideBookings, addGuideBooking,
    guideRequests, approveGuide, rejectGuide,
    users, toggleUser,
    messages,
    wishlist, toggleWishlist,
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
