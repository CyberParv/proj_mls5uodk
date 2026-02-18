export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
}

export interface MenuCategory {
  category: string
  items: MenuItem[]
}

export interface Review {
  id: string
  name: string
  rating: number
  comment: string
}
