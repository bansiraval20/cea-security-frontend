import { useState } from 'react'

import BrandSection from './components/BrandSection'
import AuthTabs from './components/AuthTabs'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'

import './App.css'

function App() {
  const [mode, setMode] = useState('login')

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const clearMessages = () => {
    setMessage('')
    setError('')
  }

  return (
    <div className="app">
      {/* Background */}
      <div className="background-circle circle-one"></div>
      <div className="background-circle circle-two"></div>
      <div className="background-circle circle-three"></div>

      <main className="auth-container">

        {/* LEFT SIDE */}
        <BrandSection />

        {/* FORM CARD */}
        <section className="form-card">

          <div className="form-header">
            <p className="welcome">Welcome back</p>

            <h2>
              {mode === 'login'
                ? 'Sign in'
                : 'Create account'}
            </h2>

            <p className="subtitle">
              {mode === 'login'
                ? 'Enter your credentials to continue.'
                : 'Register your customer account.'}
            </p>
          </div>

          {/* LOGIN / REGISTER TABS */}
          <AuthTabs
            mode={mode}
            setMode={setMode}
            clearMessages={clearMessages}
          />

          {/* MESSAGES */}
          {message && (
            <div className="message success">
              ✓ {message}
            </div>
          )}

          {error && (
            <div className="message error">
              ⚠ {error}
            </div>
          )}

          {/* LOGIN */}
          {mode === 'login' && (
            <LoginForm
              setMessage={setMessage}
              setError={setError}
              clearMessages={clearMessages}
            />
          )}

          {/* REGISTER */}
          {mode === 'register' && (
            <RegisterForm
              setMessage={setMessage}
              setError={setError}
              clearMessages={clearMessages}
              setMode={setMode}
            />
          )}

        </section>
      </main>
    </div>
  )
}

export default App