export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'member' | 'viewer'
  teamId: string | null
  createdAt: string
  updatedAt: string
}

export interface Team {
  id: string
  name: string
  description: string
  memberCount: number
  createdAt: string
  updatedAt: string
}

export interface Permission {
  id: string
  userId: string
  teamId: string
  canEdit: boolean
  canDelete: boolean
  canView: boolean
  createdAt: string
}

export interface DashboardState {
  users: User[]
  teams: Team[]
  permissions: Permission[]
  currentUser: User | null
  isLoading: boolean
  error: string | null
}
