import type { Document, ObjectId } from 'mongodb'

export interface OrderDocument extends Document {
  userId: string
  productId: string
  quantity: number
  unitPrice: number
  totalAmount: number
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'FAILED'
  createdAt: Date
}