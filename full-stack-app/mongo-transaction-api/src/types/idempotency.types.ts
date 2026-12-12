import { Document } from 'mongodb'

export interface IdempotencyDocument extends Document {
  key: string
  requestHash: string
  status: 'PENDING' | 'SUCCESS'
  response?: {
    statusCode: number
    body: object
  }
  createdAt: Date
  expiresAt: Date
}
