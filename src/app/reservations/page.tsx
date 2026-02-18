"use client"
import ReservationForm from '@/components/ReservationForm'

export default function ReservationsPage() {
  return (
    <section className="px-6 py-12 max-w-lg mx-auto">
      <h1 className="text-4xl font-serif mb-8 text-primary">Reserve a Table</h1>
      <ReservationForm />
    </section>
  )
}
