import axios from 'axios'

export const api = axios.create({
  baseURL: '/mock-api',
  timeout: 1500,
})

export function cloneData(data) {
  return JSON.parse(JSON.stringify(data))
}

export function mockResponse(data, delay = 650) {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(cloneData(data)), delay)
  })
}
