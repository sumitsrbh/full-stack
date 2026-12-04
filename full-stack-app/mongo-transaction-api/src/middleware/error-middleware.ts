import type { ErrorRequestHandler } from 'express'
import { AppError } from '../errors/app-error.js'

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).send({ success: false, message: err.message })
    return
  }
  console.error('Internal server error', err)
  res.status(500).send({ success: false, message: 'Internal server error' })
}
