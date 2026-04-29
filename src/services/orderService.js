import orders from '../data/orders.json'
import { mockResponse } from './api'

export async function getOrders() {
  return mockResponse(orders)
}
