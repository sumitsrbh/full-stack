import type { Collection, Document, ObjectId, MongoClient } from 'mongodb'
import type { PlaceOrderInput } from './order.schema.js'
import { AppError } from '../errors/app-error.js'

export interface ProductDocument extends Document {
  _id: string
  name: string
  price: number
  stock: number
  status: 'active' | 'inactive'
}

export interface OrderDocument extends Document {
  userId: string
  productId: string
  quantity: number
  unitPrice: number
  totalAmount: number
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'FAILED'
  createdAt: Date
}
export interface PaymentDocument extends Document {
  userId: string
  orderId: ObjectId
  amount: number
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'FAILED'
  createdAt: Date
}

interface OrderServiceDependencies {
  client: MongoClient
  productsCollection: Collection<ProductDocument>
  ordersCollection: Collection<OrderDocument>
  paymentsCollection: Collection<PaymentDocument>
}

// now inferring from zod defination.
// interface PlaceOrderInput {
//   userId: string
//   productId: string
//   quantity: number
// }

export class OrderService {
  constructor(private readonly dependencies: OrderServiceDependencies) {}

  async placeOrder(input: PlaceOrderInput) {
    const session = this.dependencies.client.startSession()

    try {
      const result = await session.withTransaction(async () => {
        //Transaction operaton
        const updatedProduct =
          await this.dependencies.productsCollection.findOneAndUpdate(
            {
              _id: input.productId,
              status: 'active',
              stock: { $gte: input.quantity },
            },
            {
              $inc: {
                stock: -input.quantity,
              },
            },
            { session, returnDocument: 'after' },
          )
        if (!updatedProduct) {
          throw new AppError(
            'Product not found, inactive, or insufficient stock',
            409,
          )
        }
        const totalAmount = updatedProduct.price * input.quantity

        const order: OrderDocument = {
          userId: input.userId,
          productId: updatedProduct._id,
          quantity: input.quantity,
          unitPrice: updatedProduct.price,
          totalAmount,
          status: 'PENDING',
          createdAt: new Date(),
        }

        const orderResult = await this.dependencies.ordersCollection.insertOne(
          order,
          { session },
        )

        const payment: PaymentDocument = {
          userId: input.userId,
          orderId: orderResult.insertedId,
          amount: totalAmount,
          status: 'PENDING',
          createdAt: new Date(),
        }

        const paymentResult =
          await this.dependencies.paymentsCollection.insertOne(payment, {
            session,
          })

        return {
          orderId: orderResult.insertedId,
          paymentId: paymentResult.insertedId,
          totalAmount,
        }
      })
      return result
    } finally {
      await session.endSession()
    }
  }
}
