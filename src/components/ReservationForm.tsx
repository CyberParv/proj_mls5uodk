"use client"
import { useState, FormEvent } from 'react'

export default function ReservationForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [guests, setGuests] = useState(1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSuccess(true)
      setName('')
      setEmail('')
      setPhone('')
      setDate('')
      setTime('')
      setGuests(1)
    } catch (err) {
      setError('Failed to submit reservation. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {success && <p className="text-green-600 font-semibold">Reservation successful!</p>}
      {error && <p className="text-red-600 font-semibold">{error}</p>}
      <div>
        <label htmlFor="name" className="block font-semibold mb-1">Name</label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          disabled={loading}
        />
      </div>
      <div>
        <label htmlFor="email" className="block font-semibold mb-1">Email</label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          disabled={loading}
        />
      </div>
      <div>
        <label htmlFor="phone" className="block font-semibold mb-1">Phone</label>
        <input
          id="phone"
          type="tel"
          required
          value={phone}
          onChange={e => setPhone(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          disabled={loading}
        />
      </div>
      <div>
        <label htmlFor="date" className="block font-semibold mb-1">Date</label>
        <input
          id="date"
          type="date"
          required
          value={date}
          onChange={e => setDate(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          disabled={loading}
          min={new Date().toISOString().split('T')[0]}
        />
      </div>
      <div>
        <label htmlFor="time" className="block font-semibold mb-1">Time</label>
        <input
          id="time"
          type="time"
          required
          value={time}
          onChange={e => setTime(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          disabled={loading}
        />
      </div>
      <div>
        <label htmlFor="guests" className="block font-semibold mb-1">Guests</label>
        <input
          id="guests"
          type="number"
          min={1}
          max={20}
          required
          value={guests}
          onChange={e => setGuests(Number(e.target.value))}
          className="w-full border border-gray-300 rounded px-3 py-2"
          disabled={loading}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-primary text-white px-6 py-2 rounded hover:bg-red-700 transition"
      >
        {loading ? 'Submitting...' : 'Reserve'}
      </button>
    </form>
  )
}
