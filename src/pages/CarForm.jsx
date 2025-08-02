import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCars, addCar } from '../features/cars/carSlice'
import { useNavigate } from 'react-router-dom'

const CarForm = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { list: cars, loading, error } = useSelector((state) => state.cars)

  const [formData, setFormData] = useState({
    name: '',
    carCode: '',
    selectedCar: '',
  })

  // گرفتن لیست خودروها از API
  useEffect(() => {
    dispatch(fetchCars())
  }, [dispatch])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(addCar({
      name: formData.name,
      carCode: formData.carCode,
    }))
      .unwrap()
      .then(() => {
        alert('ماشین با موفقیت ثبت شد ✅')
        setFormData({ name: '', carCode: '', selectedCar: '' })
      })
      .catch((err) => {
        console.error('خطا در ثبت:', err)
        alert('ثبت ماشین ناموفق بود ❌')
      })
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>فرم ثبت ماشین</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>نام ماشین: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div style={{ marginTop: '10px' }}>
          <label>کد ماشین: </label>
          <input
            type="text"
            name="carCode"
            value={formData.carCode}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginTop: '10px' }}>
          <label>انتخاب خودرو:</label>
          {loading ? (
            <p>در حال بارگذاری خودروها...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <select
              name="selectedCar"
              value={formData.selectedCar}
              onChange={handleChange}
            >
              <option value="">انتخاب کنید</option>
              {cars.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.name} - {car.code}
                </option>
              ))}
            </select>
          )}
        </div>

        <button type="submit" style={{ marginTop: '20px' }} disabled={loading}>
          ثبت
        </button>
      </form>

      {/* دکمه نمایش لیست */}
      <button
        onClick={() => navigate('/car-list')}
        style={{ marginTop: '20px' }}
      >
        نمایش جدول خودروها
      </button>
    </div>
  )
}

export default CarForm