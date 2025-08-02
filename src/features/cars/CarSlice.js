// src/features/cars/carSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const BASE_URL = 'https://ag.yuzportal.ir/api/v1/app/admin/Cars'

export const fetchCars = createAsyncThunk(
  'cars/fetchCars',
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token
    try {
      const res = await axios.get(`${BASE_URL}/simple`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Tenant-Sub': 'yuztech',
        },
      })
      return res.data.result
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)

export const addCar = createAsyncThunk(
  'cars/addCar',
  async (data, thunkAPI) => {
    const token = thunkAPI.getState().auth.token
    try {
      const res = await axios.post(BASE_URL, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Tenant-Sub': 'yuztech',
        },
      })
      return res.data
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
  }
)

const carSlice = createSlice({
  name: 'cars',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchCars.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(addCar.fulfilled, (state, action) => {
        state.list.push(action.payload)
      })
  },
})

export default carSlice.reducer