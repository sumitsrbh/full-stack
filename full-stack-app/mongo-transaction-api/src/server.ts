import { OrderService } from './services/order.service.js'
import type {
  ProductDocument,
  PaymentDocument,
  IdempotencyDocument,
  OrderDocument,
} from '../src/types/index.js'
import 'dotenv/config'
import express from 'express'
import { connectToDb } from './config/mongodb.js'
import { orderSchema } from './services/order.schema.js'
import { errorHandler } from './middleware/error-middleware.js'

const app = express()

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`)
  next()
})

app.use(express.json())

app.get('/health', (_req, res) => {
  console.log('Health endpoint reached')

  res.status(200).json({
    success: true,
    message: 'MongoDB Transactions API is running',
  })
})

const PORT = Number(process.env.PORT ?? 3000)

async function startServer() {
  try {
    const { db, client } = await connectToDb()

    const productsCollection = db.collection<ProductDocument>('products')
    const ordersCollection = db.collection<OrderDocument>('orders')
    const paymentsCollection = db.collection<PaymentDocument>('payments')
    const idempotencyCollection =
      db.collection<IdempotencyDocument>('idempotency_keys')

    const orderService = new OrderService({
      client,
      productsCollection,
      ordersCollection,
      paymentsCollection,
      idempotencyCollection,
    })

    app.post('/orders', async (req, res) => {
      const idempotencyKey = req.get('Idempotency-Key')?.trim()

      if (!idempotencyKey) {
        res.status(400).json({
          success: false,
          message: 'Idempotency-Key header is required',
        })
        return
      }
      const result = orderSchema.safeParse(req.body)
      if (result.success === false) {
        res.status(400).send({
          success: false,
          message: 'Invalid request',
          error: result.error.issues,
        })
        return
      }
      const data = await orderService.placeOrder(result.data, idempotencyKey)
      res.status(201).send({ success: true, data })
    })
    app.use(errorHandler)
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server', error)
    process.exit(1)
  }
}
startServer()
