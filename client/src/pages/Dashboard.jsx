import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts, addProduct, updateProduct, deleteProduct } from '../store/slices/productsSlice'
import { useNavigate } from 'react-router-dom'
import { logout } from '../store/slices/authSlice'

export default function Dashboard() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { items, status, error } = useSelector(s => s.products)
  const [form, setForm] = useState({ name: '', price: 0, description: '' })
  const [editing, setEditing] = useState(null)

  useEffect(() => { dispatch(fetchProducts()) }, [dispatch])

  const submit = async (e) => {
    e.preventDefault()
    if (editing) {
      await dispatch(updateProduct({ id: editing.id, patch: form }))
      setEditing(null)
    } else {
      await dispatch(addProduct(form))
    }
    setForm({ name: '', price: 0, description: '' })
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={() => { dispatch(logout()); navigate('/login') }}
          className="px-3 py-2 rounded bg-gray-200"
        >Logout</button>
      </div>

      <form onSubmit={submit} className="bg-white p-4 rounded-xl shadow space-y-3">
        <div className="grid md:grid-cols-3 gap-3">
          <input className="border p-2 rounded" placeholder="Product name" value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="border p-2 rounded" placeholder="Price" type="number" step="0.01" value={form.price}
            onChange={e => setForm({ ...form, price: parseFloat(e.target.value) || 0 })} required />
          <input className="border p-2 rounded md:col-span-1" placeholder="Description" value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })} />
        </div>
        <button className="px-4 py-2 rounded bg-blue-600 text-white">{editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" className="ml-2 px-4 py-2 rounded bg-gray-300" onClick={() => { setEditing(null); setForm({ name:'', price:0, description:'' })}}>Cancel</button>}
      </form>

      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-2">Your Products</h2>
        {status === 'loading' && <p>Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}
        <table className="w-full border-collapse">
          <thead>
            <tr className="[&>*]:text-left [&>*]:border-b [&>*]:p-2">
              <th>ID</th><th>Name</th><th>Price</th><th>Description</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(it => (
              <tr key={it.id} className="[&>*]:border-b [&>*]:p-2">
                <td>{it.id}</td>
                <td>{it.name}</td>
                <td>{it.price}</td>
                <td>{it.description}</td>
                <td className="space-x-2">
                  <button className="px-2 py-1 rounded bg-yellow-200"
                    onClick={() => { setEditing(it); setForm({ name: it.name, price: it.price, description: it.description || '' }) }}
                  >Edit</button>
                  <button className="px-2 py-1 rounded bg-red-500 text-white"
                    onClick={() => dispatch(deleteProduct(it.id))}
                  >Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
