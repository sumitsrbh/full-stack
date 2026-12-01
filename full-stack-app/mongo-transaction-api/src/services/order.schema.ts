import { z } from 'zod'

export const orderSchema = z.object({
  userId: z.string().trim().min(1),
  productId: z.string().trim().min(1),
  quantity: z.number().int().positive(),
})

export type PlaceOrderInput = z.infer<typeof orderSchema>
