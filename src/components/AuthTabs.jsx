const AuthTabs = ({ mode, setMode, clearMessages }) => {
  const handleModeChange = (newMode) => {
    setMode(newMode)
    clearMessages()
  }

  return (
    <div className="tabs">
      <button
        className={mode === 'login' ? 'active' : ''}
        onClick={() => handleModeChange('login')}
      >
        Login
      </button>

      <button
        className={mode === 'register' ? 'active' : ''}
        onClick={() => handleModeChange('register')}
      >
        Register
      </button>
    </div>
  )
}

export default AuthTabs