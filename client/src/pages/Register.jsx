import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { register as registerAction } from '../store/slices/authSlice'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { status, error } = useSelector(s => s.auth)
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const submit = async (e) => {
    e.preventDefault()
    const res = await dispatch(registerAction(form))
    if (res.type.endsWith('fulfilled')) navigate('/login')
  }

  return (
    <div className="min-h-screen grid place-items-center">
      <form onSubmit={submit} className="bg-white p-8 rounded-2xl shadow w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Register</h1>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <input
          className="w-full border p-2 rounded"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="w-full border p-2 rounded"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          required
        />
        <button disabled={status==='loading'} className="w-full py-2 rounded bg-blue-600 text-white">
          {status==='loading' ? 'Loading...' : 'Create account'}
        </button>
        <p className="text-sm">Have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  )
}
