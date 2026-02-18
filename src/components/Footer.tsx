"use client"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary text-secondary text-center py-6 mt-12">
      <p>© {year} Bella Cucina. All rights reserved.</p>
    </footer>
  )
}
