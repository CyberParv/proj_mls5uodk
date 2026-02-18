"use client"
import { MenuItem } from '@/types'

interface MenuCardProps {
  item: MenuItem
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="border border-gray-200 p-4 rounded shadow-sm hover:shadow-md transition bg-white">
      <header className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-primary">{item.name}</h3>
        <span className="font-semibold text-gray-700">${item.price.toFixed(2)}</span>
      </header>
      <p className="text-gray-600 text-sm">{item.description}</p>
    </article>
  )
}
