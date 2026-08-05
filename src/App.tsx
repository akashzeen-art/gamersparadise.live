import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import CosmicBackground from './components/CosmicBackground'
import Preloader from './components/Preloader'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import PlayPage from './pages/PlayPage'
import ProfilePage from './pages/ProfilePage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Preloader durationMs={5000} />
      <CosmicBackground />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/play/:slug" element={<PlayPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
