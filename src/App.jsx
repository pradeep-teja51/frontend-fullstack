import React, { useState, useEffect } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import LandingPage from './pages/LandingPage'
import { Sidebar } from './components/Shared'
import AdminPages  from './pages/admin/AdminPages'
import HostPages   from './pages/host/HostPages'
import TouristPages from './pages/tourist/TouristPages'
import GuidePages  from './pages/guide/GuidePages'


const DEFAULT_PAGE = {
  Admin:     'dashboard',
  Host:      'dashboard',
  Tourist:   'discover',
  LocalGuide:'dashboard',
}

function AppShell() {
  const { role } = useApp()
  const [page, setPage] = useState(DEFAULT_PAGE[role] || 'dashboard')

  useEffect(() => {
    if (role) setPage(DEFAULT_PAGE[role] || 'dashboard')
  }, [role])

  if (!role) return <LandingPage />

  return (
    <div className="shell">
      <Sidebar active={page} setActive={setPage} />
      <main className="main">
        {role === 'Admin'      && <AdminPages   page={page} setPage={setPage} />}
        {role === 'Host'       && <HostPages    page={page} setPage={setPage} />}
        {role === 'Tourist'    && <TouristPages page={page} setPage={setPage} />}
        {role === 'LocalGuide' && <GuidePages   page={page} setPage={setPage} />}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}
