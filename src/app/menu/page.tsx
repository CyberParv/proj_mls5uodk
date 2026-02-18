"use client"
import { MenuItem, MenuCategory } from '@/types'
import MenuCard from '@/components/MenuCard'

const menuData: MenuCategory[] = [
  {
    category: 'Antipasti',
    items: [
      { id: '1', name: 'Bruschetta', description: 'Grilled bread, garlic, tomatoes, olive oil', price: 8 },
      { id: '2', name: 'Caprese Salad', description: 'Fresh mozzarella, tomatoes, basil, olive oil', price: 10 }
    ]
  },
  {
    category: 'Pasta',
    items: [
      { id: '3', name: 'Spaghetti Carbonara', description: 'Eggs, Pecorino Romano, guanciale, black pepper', price: 16 },
      { id: '4', name: 'Penne Arrabbiata', description: 'Spicy tomato sauce, garlic, chili', price: 14 }
    ]
  },
  {
    category: 'Dolci',
    items: [
      { id: '5', name: 'Tiramisu', description: 'Coffee-flavored Italian dessert', price: 7 },
      { id: '6', name: 'Panna Cotta', description: 'Creamy vanilla dessert with berry sauce', price: 8 }
    ]
  }
]

export default function MenuPage() {
  return (
    <section className="px-6 py-12 max-w-5xl mx-auto">
      <h1 className="text-4xl font-serif mb-8 text-primary">Our Menu</h1>
      {menuData.map(({ category, items }) => (
        <div key={category} className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 border-b border-primary pb-1">{category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
