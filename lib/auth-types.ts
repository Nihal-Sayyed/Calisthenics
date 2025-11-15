export type UserRole = 'admin' | 'user'

export interface User {
  id: string
  email: string
  password: string // In production, this should be hashed
  role: UserRole
  name: string
  createdAt: string
  isActive: boolean
}

export interface AuthUser {
  id: string
  email: string
  role: UserRole
  name: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupData {
  email: string
  password: string
  name: string
}
