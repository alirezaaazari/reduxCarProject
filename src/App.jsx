import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import CarForm from './pages/CarForm'
import CarList from './pages/CarList'
import EditCar from './pages/EditCar'
import { useSelector } from 'react-redux'

const App = () => {
  const token = useSelector((state) => state.auth.token)

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/car-form"
        element={token ? <CarForm /> : <Navigate to="/" />}
      />
      <Route
        path="/car-list"
        element={token ? <CarList /> : <Navigate to="/" />}
      />
      <Route
        path="/edit-car/:carId"
        element={token ? <EditCar /> : <Navigate to="/" />}
      />
    </Routes>
  )
}

export default App