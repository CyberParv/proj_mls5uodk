"use client"
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative w-full h-[70vh] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: 'url(/hero-bg.jpg)' }}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative text-center text-white max-w-3xl px-4">
        <h1 className="text-5xl font-serif font-bold mb-4">Welcome to Bella Cucina</h1>
        <p className="text-xl mb-6">Experience the authentic taste of Italy in every bite.</p>
      </div>
    </section>
  )
}
