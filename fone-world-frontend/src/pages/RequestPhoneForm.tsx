import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const RequestPhoneForm: React.FC = () => {
  const [model, setModel] = useState('')
  const [budget, setBudget] = useState('')
  const [usage, setUsage] = useState('')
  const [features, setFeatures] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="ai-form-page">
      <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>
      <h2>Request a Phone</h2>

      {submitted ? (
        <div className="ai-success">
          <h3>Request Submitted</h3>
          <p>Thanks for requesting a phone. We will match the best options and get back to you soon.</p>
        </div>
      ) : (
        <form className="ai-form" onSubmit={handleSubmit}>
          <label>
            Preferred Model / Brand
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="e.g. iPhone, Samsung Galaxy"
            />
          </label>
          <label>
            Budget Range
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. ₹20,000 - ₹35,000"
            />
          </label>
          <label>
            Primary Usage
            <textarea
              value={usage}
              onChange={(e) => setUsage(e.target.value)}
              placeholder="Gaming, work, photography, etc."
              required
            />
          </label>
          <label>
            Important Features
            <input
              type="text"
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              placeholder="e.g. long battery, good camera"
            />
          </label>
          <button type="submit" className="submit-btn">Submit Request</button>
        </form>
      )}
    </div>
  )
}

export default RequestPhoneForm