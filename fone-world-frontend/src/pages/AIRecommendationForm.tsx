import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const AIRecommendationForm: React.FC = () => {
  const [usage, setUsage] = useState('')
  const [important, setImportant] = useState('')
  const [notImportant, setNotImportant] = useState('')
  const [budget, setBudget] = useState('')
  const [features, setFeatures] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const [searchParams] = useSearchParams()
  const phoneName = searchParams.get('phone') || 'AI Recommended Phone'
  const navigate = useNavigate()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="ai-form-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>
      <h2>AI Recommendation Form</h2>
      <p>Selected: <strong>{phoneName}</strong></p>

      {submitted ? (
        <div className="ai-success">
          <h3>Thank you!</h3>
          <p>Your details for smart AI phone recommendation are submitted.</p>
          <p>We will analyze: usage, priorities, budget and feature preferences.</p>
        </div>
      ) : (
        <form className="ai-form" onSubmit={handleSubmit}>
          <label>
            How do you plan to use the phone?
            <textarea
              value={usage}
              onChange={(e) => setUsage(e.target.value)}
              placeholder="Gaming, photography, office, etc."
              required
            />
          </label>

          <label>
            Most important factors
            <input
              type="text"
              value={important}
              onChange={(e) => setImportant(e.target.value)}
              placeholder="Battery, camera, CPU, price"
              required
            />
          </label>

          <label>
            Not important factors
            <input
              type="text"
              value={notImportant}
              onChange={(e) => setNotImportant(e.target.value)}
              placeholder="Brand, weight, size, etc."
            />
          </label>

          <label>
            Price/Budget range
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="Example: ₹30,000 - ₹50,000"
            />
          </label>

          <label>
            Additional desired features
            <textarea
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              placeholder="5G, fast charge, water resistance, stylus..."
            />
          </label>

          <button type="submit" className="submit-btn">Submit</button>
        </form>
      )}
    </div>
  )
}

export default AIRecommendationForm