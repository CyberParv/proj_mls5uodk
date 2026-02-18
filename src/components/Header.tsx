"use client"
import Link from 'next/link'
import { useState } from 'react'
import clsx from 'clsx'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-primary text-white">
      <nav className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-serif">
          Bella Cucina
        </Link>
        <button
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(open => !open)}
          className="md:hidden focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
        <ul
          className={clsx(
            'flex-col absolute md:flex md:flex-row md:static bg-primary md:bg-transparent w-full md:w-auto left-0 md:left-auto top-full md:top-auto',
            {
              hidden: !menuOpen
            }
          )}
        >
          <li>
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-secondary hover:text-primary md:hover:bg-transparent md:px-6 md:py-0"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/menu"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-secondary hover:text-primary md:hover:bg-transparent md:px-6 md:py-0"
            >
              Menu
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-secondary hover:text-primary md:hover:bg-transparent md:px-6 md:py-0"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/reservations"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-secondary hover:text-primary md:hover:bg-transparent md:px-6 md:py-0"
            >
              Reservations
            </Link>
          </li>
          <li>
            <Link
              href="/gallery"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-secondary hover:text-primary md:hover:bg-transparent md:px-6 md:py-0"
            >
              Gallery
            </Link>
          </li>
          <li>
            <Link
              href="/reviews"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-secondary hover:text-primary md:hover:bg-transparent md:px-6 md:py-0"
            >
              Reviews
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 hover:bg-secondary hover:text-primary md:hover:bg-transparent md:px-6 md:py-0"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
