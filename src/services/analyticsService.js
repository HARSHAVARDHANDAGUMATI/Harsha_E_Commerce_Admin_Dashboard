import analytics from '../data/analytics.json'
import users from '../data/users.json'
import products from '../data/products.json'
import orders from '../data/orders.json'
import payments from '../data/payments.json'
import { mockResponse } from './api'

export async function getAnalytics() {
  return mockResponse(analytics)
}

export async function getGlobalSearchResults(query) {
  const keyword = query.trim().toLowerCase()

  if (!keyword) {
    return mockResponse([])
  }

  const userResults = users
    .filter((user) => [user.name, user.email, user.id].some((value) => value.toLowerCase().includes(keyword)))
    .map((user) => ({
      id: user.id,
      title: user.name,
      subtitle: user.email,
      type: 'User',
      path: '/users',
    }))

  const productResults = products
    .filter((product) => [product.name, product.category, product.id].some((value) => value.toLowerCase().includes(keyword)))
    .map((product) => ({
      id: product.id,
      title: product.name,
      subtitle: product.category,
      type: 'Product',
      path: '/products',
    }))

  const orderResults = orders
    .filter((order) => [order.id, order.customer, order.customerEmail].some((value) => value.toLowerCase().includes(keyword)))
    .map((order) => ({
      id: order.id,
      title: order.id,
      subtitle: order.customer,
      type: 'Order',
      path: '/orders',
    }))

  const paymentResults = payments
    .filter((payment) => [payment.id, payment.orderId, payment.customer].some((value) => value.toLowerCase().includes(keyword)))
    .map((payment) => ({
      id: payment.id,
      title: payment.id,
      subtitle: `${payment.customer} · ${payment.orderId}`,
      type: 'Payment',
      path: '/payments',
    }))

  return mockResponse([...userResults, ...productResults, ...orderResults, ...paymentResults].slice(0, 10), 450)
}
