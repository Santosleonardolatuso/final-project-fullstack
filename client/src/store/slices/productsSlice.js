import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api'

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const { data } = await api.get('/api/products')
  return data
})

export const addProduct = createAsyncThunk('products/add', async (payload) => {
  const { data } = await api.post('/api/products', payload)
  return data
})

export const updateProduct = createAsyncThunk('products/update', async ({ id, patch }) => {
  const { data } = await api.put(`/api/products/${id}`, patch)
  return data
})

export const deleteProduct = createAsyncThunk('products/delete', async (id) => {
  await api.delete(`/api/products/${id}`)
  return id
})

const slice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, s => { s.status = 'loading' })
      .addCase(fetchProducts.fulfilled, (s,a) => { s.status = 'succeeded'; s.items = a.payload })
      .addCase(fetchProducts.rejected, (s,a) => { s.status = 'failed'; s.error = a.error.message })
      .addCase(addProduct.fulfilled, (s,a) => { s.items.unshift(a.payload) })
      .addCase(updateProduct.fulfilled, (s,a) => {
        const idx = s.items.findIndex(x => x.id === a.payload.id)
        if (idx >= 0) s.items[idx] = a.payload
      })
      .addCase(deleteProduct.fulfilled, (s,a) => {
        s.items = s.items.filter(x => x.id !== a.payload)
      })
  }
})

export default slice.reducer
