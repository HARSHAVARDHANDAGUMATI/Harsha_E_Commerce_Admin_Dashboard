import products from '../data/products.json'
import { mockResponse } from './api'

export async function getProducts() {
  return mockResponse(products)
}
