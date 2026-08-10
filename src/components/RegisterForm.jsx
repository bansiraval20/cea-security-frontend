import { useState } from 'react'
import { registerCustomer } from '../services/api'

const RegisterForm = ({ setMessage, setError, clearMessages, setMode }) => {
  const [registerData, setRegisterData] = useState({
    emailId: '',
    name: '',
    dateOfBirth: '',
    street: '',
    city: '',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    })
  }

  const handleRegister = async (e) => {
    e.preventDefault()

    clearMessages()

    if (
      !registerData.emailId ||
      !registerData.name ||
      !registerData.dateOfBirth ||
      !registerData.street ||
      !registerData.city
    ) {
      setError('Please fill all fields.')
      return
    }

    if (!registerData.emailId.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }

    // Correct regex for letters and spaces
    if (!/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(registerData.name)) {
      setError('Name can contain only letters and spaces.')
      return
    }

    const selectedDate = new Date(registerData.dateOfBirth)
    const today = new Date()

    if (selectedDate > today) {
      setError('Date of birth cannot be a future date.')
      return
    }

    try {
      setLoading(true)

      const requestBody = {
        emailId: registerData.emailId,
        name: registerData.name,
        dateOfBirth: registerData.dateOfBirth,
        addressDTO: {
          street: registerData.street,
          city: registerData.city,
        },
      }

      const { response, result } =
        await registerCustomer(requestBody)

      if (response.ok) {
        setMessage('Registration successful! You can now login.')

        setRegisterData({
          emailId: '',
          name: '',
          dateOfBirth: '',
          street: '',
          city: '',
        })

        setTimeout(() => {
          setMode('login')
          setMessage('')
        }, 1800)
      } else {
        setError(result || 'Registration failed.')
      }
    } catch{
      setError('Unable to connect to Spring Boot server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleRegister}>
      <div className="two-column">
        <div className="input-group">
          <label>Full Name</label>

          <input
            type="text"
            name="name"
            placeholder="John Doe"
            value={registerData.name}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Email</label>

          <input
            type="email"
            name="emailId"
            placeholder="john@gmail.com"
            value={registerData.emailId}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="input-group">
        <label>Date of Birth</label>

        <input
          type="date"
          name="dateOfBirth"
          value={registerData.dateOfBirth}
          onChange={handleChange}
        />

        <small className="field-hint">
          Used as password in the current backend authentication design.
        </small>
      </div>

      <div className="two-column">
        <div className="input-group">
          <label>Street</label>

          <input
            type="text"
            name="street"
            placeholder="15 Yemen Road"
            value={registerData.street}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>City</label>

          <input
            type="text"
            name="city"
            placeholder="Ahmedabad"
            value={registerData.city}
            onChange={handleChange}
          />
        </div>
      </div>

      <button
        className="submit-button"
        type="submit"
        disabled={loading}
      >
        {loading ? 'Creating account...' : 'Create Account →'}
      </button>
    </form>
  )
}

export default RegisterForm