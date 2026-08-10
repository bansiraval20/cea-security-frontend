import { useState } from 'react'
import { loginCustomer } from '../services/api'

const LoginForm = ({ setMessage, setError, clearMessages }) => {
  const [loginData, setLoginData] = useState({
    emailId: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    clearMessages()

    if (!loginData.emailId || !loginData.password) {
      setError('Please enter email and password.')
      return
    }

    if (!loginData.emailId.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }

    try {
      setLoading(true)

      const { response, credentials } = await loginCustomer(
        loginData.emailId,
        loginData.password
      )

      if (response.ok) {
        localStorage.setItem('ceaAuth', credentials)
        localStorage.setItem('ceaUser', loginData.emailId)

        setMessage(
          'Login successful! Authentication verified from database.'
        )
      } else if (response.status === 401) {
        setError('Invalid email or password.')
      } else {
        setError(`Login failed. Status: ${response.status}`)
      }
    } catch {
      setError('Unable to connect to Spring Boot server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <div className="input-group">
        <label>Email Address</label>

        <div className="input-wrapper">
          <span>✉</span>

          <input
            type="email"
            name="emailId"
            placeholder="martin@infy.com"
            value={loginData.emailId}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="input-group">
        <label>Password</label>

        <div className="input-wrapper">
          <span>🔑</span>

          <input
            type="password"
            name="password"
            placeholder="YYYY-MM-DD"
            value={loginData.password}
            onChange={handleChange}
          />
        </div>
      </div>

      <button
        className="submit-button"
        type="submit"
        disabled={loading}
      >
        {loading ? 'Authenticating...' : 'Sign In →'}
      </button>

      <p className="hint">
        Demo: bansi@gmail.com / 2006-07-20
      </p>
    </form>
  )
}

export default LoginForm