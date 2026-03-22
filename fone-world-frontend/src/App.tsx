import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AIRecommendationForm from './pages/AIRecommendationForm'
import RequestPhoneForm from './pages/RequestPhoneForm'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai-recommend-form" element={<AIRecommendationForm />} />
        <Route path="/request-phone-form" element={<RequestPhoneForm />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
