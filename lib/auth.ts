import { User, AuthUser, LoginCredentials, SignupData } from './auth-types'

const USERS_KEY = 'calisthenics_users'
const CURRENT_USER_KEY = 'calisthenics_current_user'

// Initialize with default admin account
export function initializeAuth() {
  if (typeof window === 'undefined') return

  const users = getUsers()
  if (users.length === 0) {
    // Create default admin account
    const defaultAdmin: User = {
      id: 'admin-1',
      email: 'admin@calisthenics.com',
      password: 'admin123', // In production, hash this
      role: 'admin',
      name: 'Admin User',
      createdAt: new Date().toISOString(),
      isActive: true,
    }
    localStorage.setItem(USERS_KEY, JSON.stringify([defaultAdmin]))
  }
}

export function getUsers(): User[] {
  if (typeof window === 'undefined') return []
  const users = localStorage.getItem(USERS_KEY)
  return users ? JSON.parse(users) : []
}

export function saveUsers(users: User[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function login(credentials: LoginCredentials): AuthUser | null {
  const users = getUsers()
  const user = users.find(
    (u) => u.email === credentials.email && u.password === credentials.password && u.isActive
  )

  if (user) {
    const authUser: AuthUser = {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    }
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(authUser))
    return authUser
  }

  return null
}

export function signup(data: SignupData): AuthUser | null {
  const users = getUsers()
  
  // Check if email already exists
  if (users.some((u) => u.email === data.email)) {
    return null
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    email: data.email,
    password: data.password,
    role: 'user',
    name: data.name,
    createdAt: new Date().toISOString(),
    isActive: true,
  }

  users.push(newUser)
  saveUsers(users)

  const authUser: AuthUser = {
    id: newUser.id,
    email: newUser.email,
    role: newUser.role,
    name: newUser.name,
  }
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(authUser))
  return authUser
}

export function logout() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(CURRENT_USER_KEY)
}

export function getCurrentUser(): AuthUser | null {
  if (typeof window === 'undefined') return null
  const user = localStorage.getItem(CURRENT_USER_KEY)
  return user ? JSON.parse(user) : null
}

export function isAdmin(): boolean {
  const user = getCurrentUser()
  return user?.role === 'admin'
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null
}

// Admin functions
export function createUser(data: SignupData & { role: 'admin' | 'user' }): User | null {
  if (!isAdmin()) return null

  const users = getUsers()
  
  if (users.some((u) => u.email === data.email)) {
    return null
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    email: data.email,
    password: data.password,
    role: data.role,
    name: data.name,
    createdAt: new Date().toISOString(),
    isActive: true,
  }

  users.push(newUser)
  saveUsers(users)
  return newUser
}

export function updateUser(userId: string, updates: Partial<User>): boolean {
  if (!isAdmin()) return false

  const users = getUsers()
  const index = users.findIndex((u) => u.id === userId)
  
  if (index === -1) return false

  users[index] = { ...users[index], ...updates }
  saveUsers(users)
  return true
}

export function deleteUser(userId: string): boolean {
  if (!isAdmin()) return false

  const users = getUsers()
  const filtered = users.filter((u) => u.id !== userId)
  
  if (filtered.length === users.length) return false

  saveUsers(filtered)
  return true
}

export function toggleUserStatus(userId: string): boolean {
  if (!isAdmin()) return false

  const users = getUsers()
  const user = users.find((u) => u.id === userId)
  
  if (!user) return false

  user.isActive = !user.isActive
  saveUsers(users)
  return true
}
