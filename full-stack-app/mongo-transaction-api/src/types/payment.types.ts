import { ObjectId, Document } from 'mongodb'

export interface PaymentDocument extends Document {
  userId: string
  orderId: ObjectId
  amount: number
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'FAILED'
  createdAt: Date
}
