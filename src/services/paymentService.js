import payments from '../data/payments.json'
import { mockResponse } from './api'

export async function getPayments() {
  return mockResponse(payments)
}
