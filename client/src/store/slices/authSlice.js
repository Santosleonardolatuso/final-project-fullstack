import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api'

export const login = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/api/auth/login', payload)
    localStorage.setItem('token', data.token)
    return true
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Login failed')
  }
})

export const register = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    await api.post('/api/auth/register', payload)
    return true
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Register failed')
  }
})

const slice = createSlice({
  name: 'auth',
  initialState: { status: 'idle', error: null },
  reducers: {
    logout(state) {
      localStorage.removeItem('token')
    }
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, s => { s.status = 'loading'; s.error = null })
      .addCase(login.fulfilled, s => { s.status = 'succeeded' })
      .addCase(login.rejected, (s,a) => { s.status = 'failed'; s.error = a.payload })
      .addCase(register.pending, s => { s.status = 'loading'; s.error = null })
      .addCase(register.fulfilled, s => { s.status = 'succeeded' })
      .addCase(register.rejected, (s,a) => { s.status = 'failed'; s.error = a.payload })
  }
})

export const { logout } = slice.actions
export default slice.reducer
