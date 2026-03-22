import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AIRecommendationForm from './pages/AIRecommendationForm'
import RequestPhoneForm from './pages/RequestPhoneForm'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/ai-recommend-form" element={<AIRecommendationForm />} />
        <Route path="/request-phone-form" element={<RequestPhoneForm />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
