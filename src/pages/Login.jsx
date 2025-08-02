import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { token, loading, error } = useSelector((state) => state.auth)

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginUser(formData))
  }

  useEffect(() => {
    if (token) {
      navigate('/car-form')
    }
  }, [token, navigate])

  return (
    <div style={{ padding: '20px' }}>
      <h2>ورود</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>شماره موبایل (نام کاربری): </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>رمز عبور: </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        {loading && <p>در حال ورود...</p>}
        {error && <p style={{ color: 'red' }}>{error.message || error}</p>}

        <button type="submit" style={{ marginTop: '20px' }} disabled={loading}>
          ورود
        </button>
      </form>
    </div>
  )
}

export default Login