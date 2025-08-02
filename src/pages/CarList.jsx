import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCars } from '../features/cars/carSlice'
import { useNavigate } from 'react-router-dom'

const CarList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { list: cars, loading, error } = useSelector((state) => state.cars)

  useEffect(() => {
    dispatch(fetchCars())
  }, [dispatch])

  const handleEdit = (carId) => {
    navigate(`/edit-car/${carId}`)

  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>لیست خودروها</h2>

      {loading && <p>در حال بارگذاری خودروها...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <table border="1" cellPadding="5" style={{ width: '100%', marginTop: '20px' }}>
          <thead>
            <tr>
              <th>شماره</th>
              <th>نام خودرو</th>
              <th>آیدی خودرو</th>
              <th>ویرایش</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car, index) => (
              <tr key={car.id}>
                <td>{index + 1}</td>
                <td>{car.name}</td>
                <td>{car.id}</td>
                <td>
                  <button onClick={() => handleEdit(car.id)}>ویرایش</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default CarList