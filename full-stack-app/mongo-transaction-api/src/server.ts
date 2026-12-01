import {
  OrderService,
  type ProductDocument,
  type OrderDocument,
  type PaymentDocument,
} from './services/order.service.js'
import 'dotenv/config'
import express from 'express'
import { connectToDb } from './config/mongodb.js'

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

    const orderService = new OrderService({
      client,
      productsCollection,
      ordersCollection,
      paymentsCollection,
    })

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server', error)
    process.exit(1)
  }
}
startServer()
