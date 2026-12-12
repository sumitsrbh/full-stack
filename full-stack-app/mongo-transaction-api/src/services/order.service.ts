import type { Collection, MongoClient } from 'mongodb'
import type { PlaceOrderInput } from './order.schema.js'
import type {
  ProductDocument,
  OrderDocument,
  IdempotencyDocument,
  PaymentDocument,
} from '../types/index.js'
import { AppError } from '../errors/app-error.js'
import { createHash } from 'node:crypto'

interface OrderServiceDependencies {
  client: MongoClient
  productsCollection: Collection<ProductDocument>
  ordersCollection: Collection<OrderDocument>
  paymentsCollection: Collection<PaymentDocument>
  idempotencyCollection: Collection<IdempotencyDocument>
}

function createOrderRequestHash(input: PlaceOrderInput): string {
  const normalisedPayload = {
    userId: input.userId,
    productId: input.productId,
    quantity: input.quantity,
  }

  return createHash('sha256')
    .update(JSON.stringify(normalisedPayload))
    .digest('hex')
}

export class OrderService {
  constructor(private readonly dependencies: OrderServiceDependencies) {}

  async placeOrder(input: PlaceOrderInput, idempotencyKey: string) {
    const requestHash = createOrderRequestHash(input)
    const session = this.dependencies.client.startSession()

    try {
      const result = await session.withTransaction(async () => {
        const existingRecord =
          await this.dependencies.idempotencyCollection.findOne({
            key: idempotencyKey,
          })
        if (existingRecord) {
          if (existingRecord.requestHash !== requestHash) {
            throw new AppError(
              'Idempotency key resued with different request data',
              409,
            )
          }

          if (existingRecord.status === 'SUCCESS') {
            if (!existingRecord.response) {
              throw new Error('Completed idempotency record has no response')
            }
            return existingRecord.response.body
          }
          throw new AppError('Request is already being processed', 409)
        }

        //Transaction operaton
        const createdAt = new Date()
        const expiresAt = new Date(createdAt.getTime() + 24 * 60 * 60 * 1000)
        await this.dependencies.idempotencyCollection.insertOne(
          {
            key: idempotencyKey,
            requestHash,
            status: 'PENDING',
            createdAt,
            expiresAt,
          },
          { session },
        )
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

        const responseBody = {
          orderId: orderResult.insertedId,
          paymentId: paymentResult.insertedId,
          totalAmount,
        }

        const IdempotencyUpdate =
          this.dependencies.idempotencyCollection.updateOne(
            {
              key: idempotencyKey,
              requestHash,
              status: 'PENDING',
            },
            {
              $set: {
                status: 'SUCCESS',
                response: {
                  statusCode: 201,
                  body: responseBody,
                },
              },
            },
            { session },
          )
        if ((await IdempotencyUpdate).matchedCount !== 1) {
          throw new Error('Failed to complete idempotency record')
        }
        return responseBody
      })
      return result
    } finally {
      await session.endSession()
    }
  }
}
