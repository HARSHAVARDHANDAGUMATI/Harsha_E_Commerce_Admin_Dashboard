import users from '../data/users.json'
import { mockResponse } from './api'

export async function getUsers() {
  return mockResponse(users)
}
