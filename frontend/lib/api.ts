import axios from 'axios'
import Cookies from 'js-cookie'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8083',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('collexus_token')
    console.log('API Request Interceptor:', {
      url: config.url,
      method: config.method,
      hasToken: !!token,
      tokenPreview: token ? token.substring(0, 20) + '...' : 'No token'
    })
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
      console.log('Authorization header set:', `Bearer ${token.substring(0, 20)}...`)
    } else {
      console.log('No token found in cookies')
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = Cookies.get('collexus_refresh')
        if (refreshToken) {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8083'}/api/auth/refresh`,
            { refreshToken }
          )
          const { accessToken } = response.data
          const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
          Cookies.set('collexus_token', accessToken, { 
            secure: !isLocalhost, 
            sameSite: 'lax' 
          })
          originalRequest.headers.Authorization = `Bearer ${accessToken}`
          return api(originalRequest)
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        Cookies.remove('collexus_token')
        Cookies.remove('collexus_refresh')
        window.location.href = '/auth/login'
      }
    }

    return Promise.reject(error)
  }
)

export default api
