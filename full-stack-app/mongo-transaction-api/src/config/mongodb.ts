import { Db, MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI

if (!uri) {
  throw new Error('MONGODB_URI is not defined')
}

const client = new MongoClient(uri)

export async function connectToDb() {
  try {
    await client.connect()
    console.log('MongoDB connected successfully')
    const db = client.db('ecommerce')
    await initaliseCollection(db)
    return { db, client }
  } catch (error) {
    console.error('MongoDB connection failed:', error)
    throw error
  }
}

export async function initaliseCollection(db: Db) {
  await db
    .collection('idempotency_keys')
    .createIndex({ key: 1 }, { unique: true }, {})

  console.log('Idempotency unique index created')
}
