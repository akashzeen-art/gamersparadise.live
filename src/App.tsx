import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import CosmicBackground from './components/CosmicBackground'
import HomePage from './pages/HomePage'
import PlayPage from './pages/PlayPage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <CosmicBackground />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/play/:slug" element={<PlayPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
