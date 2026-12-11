import { Document } from 'mongodb'

export interface IdempotencyDocument extends Document {
  key: string
  requestHast: string
  status: 'PENDING' | 'SUCCESS'
  response?: {
    statusCode: number
    body: object
  }
  createdAt: Date
  expiresAt: Date
}
