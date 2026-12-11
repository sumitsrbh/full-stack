import type { Document } from 'mongodb'

export interface ProductDocument extends Document {
  _id: string
  name: string
  price: number
  stock: number
  status: 'active' | 'inactive'
}