import { MongoClient } from 'mongodb'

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
    return { db, client }
  } catch (error) {
    console.error('MongoDB connection failed:', error)
    throw error
  }
}
