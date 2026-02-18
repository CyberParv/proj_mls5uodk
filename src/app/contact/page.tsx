"use client"

export default function ContactPage() {
  return (
    <section className="px-6 py-12 max-w-3xl mx-auto">
      <h1 className="text-4xl font-serif mb-8 text-primary">Contact Us</h1>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">Address</h2>
        <p>123 Via Roma, Florence, Italy</p>
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-2">Hours</h2>
        <p>Monday - Friday: 12:00 PM - 10:00 PM</p>
        <p>Saturday - Sunday: 1:00 PM - 11:00 PM</p>
      </div>
    </section>
  )
}
