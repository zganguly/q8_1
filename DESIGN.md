# Team Management Dashboard - Design Document

## Overview
A small dashboard application for managing users, teams, and permissions. This document outlines the architecture, data models, routes, components, and state management approach.

## Data Models

### TypeScript Interfaces

```typescript
interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'member' | 'viewer'
  teamId: string | null
  createdAt: string
  updatedAt: string
}

interface Team {
  id: string
  name: string
  description: string
  memberCount: number
  createdAt: string
  updatedAt: string
}

interface Permission {
  id: string
  userId: string
  teamId: string
  canEdit: boolean
  canDelete: boolean
  canView: boolean
  createdAt: string
}

interface DashboardState {
  users: User[]
  teams: Team[]
  permissions: Permission[]
  currentUser: User | null
  isLoading: boolean
  error: string | null
}
```

## Routes

### Route Structure

```
/ - Dashboard Home
  ├── /users - User Management
  │   ├── /users/new - Create New User
  │   └── /users/:id - User Details
  ├── /teams - Team Management
  │   ├── /teams/new - Create New Team
  │   └── /teams/:id - Team Details
  └── /permissions - Permission Management
      └── /permissions/:userId - User Permissions
```

### Route Configuration

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const routes = [
  { path: '/', component: DashboardHome },
  { path: '/users', component: UserList },
  { path: '/users/new', component: CreateUser },
  { path: '/users/:id', component: UserDetails },
  { path: '/teams', component: TeamList },
  { path: '/teams/new', component: CreateTeam },
  { path: '/teams/:id', component: TeamDetails },
  { path: '/permissions', component: PermissionList },
  { path: '/permissions/:userId', component: UserPermissions }
]
```

## Key Components

### Component Hierarchy

```
App
├── Layout
│   ├── Header
│   ├── Sidebar
│   └── MainContent
│       ├── DashboardHome
│       ├── UserList
│       │   ├── UserCard
│       │   └── UserFilters
│       ├── CreateUser
│       │   └── UserForm
│       ├── UserDetails
│       │   ├── UserInfo
│       │   └── UserPermissions
│       ├── TeamList
│       │   ├── TeamCard
│       │   └── TeamFilters
│       ├── CreateTeam
│       │   └── TeamForm
│       ├── TeamDetails
│       │   ├── TeamInfo
│       │   └── TeamMembers
│       └── PermissionList
│           └── PermissionCard
```

### Component Examples

#### Layout Component
```typescript
interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="layout">
      <Header />
      <div className="layout-body">
        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  )
}
```

#### UserList Component
```typescript
interface UserListProps {
  users: User[]
  onUserClick: (userId: string) => void
  onDeleteUser: (userId: string) => void
}

function UserList({ users, onUserClick, onDeleteUser }: UserListProps) {
  return (
    <div className="user-list">
      <h2>Users</h2>
      <div className="user-grid">
        {users.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => onUserClick(user.id)}
            onDelete={() => onDeleteUser(user.id)}
          />
        ))}
      </div>
    </div>
  )
}
```

#### UserCard Component
```typescript
interface UserCardProps {
  user: User
  onClick: () => void
  onDelete: () => void
}

function UserCard({ user, onClick, onDelete }: UserCardProps) {
  return (
    <div className="user-card" onClick={onClick}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <span className={`role-badge role-${user.role}`}>
        {user.role}
      </span>
      <button onClick={(e) => {
        e.stopPropagation()
        onDelete()
      }}>
        Delete
      </button>
    </div>
  )
}
```

#### TeamList Component
```typescript
interface TeamListProps {
  teams: Team[]
  onTeamClick: (teamId: string) => void
  onDeleteTeam: (teamId: string) => void
}

function TeamList({ teams, onTeamClick, onDeleteTeam }: TeamListProps) {
  return (
    <div className="team-list">
      <h2>Teams</h2>
      <div className="team-grid">
        {teams.map(team => (
          <TeamCard
            key={team.id}
            team={team}
            onClick={() => onTeamClick(team.id)}
            onDelete={() => onDeleteTeam(team.id)}
          />
        ))}
      </div>
    </div>
  )
}
```

#### UserForm Component
```typescript
interface UserFormProps {
  initialData?: Partial<User>
  onSubmit: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
}

function UserForm({ initialData, onSubmit, onCancel }: UserFormProps) {
  const [name, setName] = useState(initialData?.name || '')
  const [email, setEmail] = useState(initialData?.email || '')
  const [role, setRole] = useState<User['role']>(initialData?.role || 'member')
  const [teamId, setTeamId] = useState(initialData?.teamId || '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      name,
      email,
      role,
      teamId: teamId || null
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        required
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <select value={role} onChange={(e) => setRole(e.target.value as User['role'])}>
        <option value="admin">Admin</option>
        <option value="member">Member</option>
        <option value="viewer">Viewer</option>
      </select>
      <select value={teamId} onChange={(e) => setTeamId(e.target.value)}>
        <option value="">No Team</option>
      </select>
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  )
}
```

## State Management Approach

### Context API Pattern

```typescript
interface DashboardContextType {
  state: DashboardState
  actions: {
    fetchUsers: () => Promise<void>
    fetchTeams: () => Promise<void>
    fetchPermissions: () => Promise<void>
    createUser: (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
    updateUser: (id: string, userData: Partial<User>) => Promise<void>
    deleteUser: (id: string) => Promise<void>
    createTeam: (teamData: Omit<Team, 'id' | 'createdAt' | 'updatedAt' | 'memberCount'>) => Promise<void>
    updateTeam: (id: string, teamData: Partial<Team>) => Promise<void>
    deleteTeam: (id: string) => Promise<void>
    updatePermission: (id: string, permissionData: Partial<Permission>) => Promise<void>
  }
}

const DashboardContext = createContext<DashboardContextType | null>(null)

function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DashboardState>({
    users: [],
    teams: [],
    permissions: [],
    currentUser: null,
    isLoading: false,
    error: null
  })

  const fetchUsers = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const response = await fetch('/api/users')
      const users = await response.json()
      setState(prev => ({ ...prev, users, isLoading: false }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to fetch users', isLoading: false }))
    }
  }

  const createUser = async (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      })
      const newUser = await response.json()
      setState(prev => ({
        ...prev,
        users: [...prev.users, newUser],
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to create user', isLoading: false }))
    }
  }

  const updateUser = async (id: string, userData: Partial<User>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const response = await fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      })
      const updatedUser = await response.json()
      setState(prev => ({
        ...prev,
        users: prev.users.map(u => u.id === id ? updatedUser : u),
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to update user', isLoading: false }))
    }
  }

  const deleteUser = async (id: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      await fetch(`/api/users/${id}`, { method: 'DELETE' })
      setState(prev => ({
        ...prev,
        users: prev.users.filter(u => u.id !== id),
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to delete user', isLoading: false }))
    }
  }

  const fetchTeams = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const response = await fetch('/api/teams')
      const teams = await response.json()
      setState(prev => ({ ...prev, teams, isLoading: false }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to fetch teams', isLoading: false }))
    }
  }

  const createTeam = async (teamData: Omit<Team, 'id' | 'createdAt' | 'updatedAt' | 'memberCount'>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const response = await fetch('/api/teams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teamData)
      })
      const newTeam = await response.json()
      setState(prev => ({
        ...prev,
        teams: [...prev.teams, newTeam],
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to create team', isLoading: false }))
    }
  }

  const updateTeam = async (id: string, teamData: Partial<Team>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const response = await fetch(`/api/teams/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teamData)
      })
      const updatedTeam = await response.json()
      setState(prev => ({
        ...prev,
        teams: prev.teams.map(t => t.id === id ? updatedTeam : t),
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to update team', isLoading: false }))
    }
  }

  const deleteTeam = async (id: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      await fetch(`/api/teams/${id}`, { method: 'DELETE' })
      setState(prev => ({
        ...prev,
        teams: prev.teams.filter(t => t.id !== id),
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to delete team', isLoading: false }))
    }
  }

  const fetchPermissions = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const response = await fetch('/api/permissions')
      const permissions = await response.json()
      setState(prev => ({ ...prev, permissions, isLoading: false }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to fetch permissions', isLoading: false }))
    }
  }

  const updatePermission = async (id: string, permissionData: Partial<Permission>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const response = await fetch(`/api/permissions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(permissionData)
      })
      const updatedPermission = await response.json()
      setState(prev => ({
        ...prev,
        permissions: prev.permissions.map(p => p.id === id ? updatedPermission : p),
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to update permission', isLoading: false }))
    }
  }

  const value: DashboardContextType = {
    state,
    actions: {
      fetchUsers,
      createUser,
      updateUser,
      deleteUser,
      fetchTeams,
      createTeam,
      updateTeam,
      deleteTeam,
      fetchPermissions,
      updatePermission
    }
  }

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  )
}

function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }
  return context
}
```

### Custom Hook Usage Example

```typescript
function UserList() {
  const { state, actions } = useDashboard()
  const navigate = useNavigate()

  useEffect(() => {
    actions.fetchUsers()
  }, [])

  const handleUserClick = (userId: string) => {
    navigate(`/users/${userId}`)
  }

  const handleDelete = async (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      await actions.deleteUser(userId)
    }
  }

  if (state.isLoading) {
    return <div>Loading...</div>
  }

  if (state.error) {
    return <div>Error: {state.error}</div>
  }

  return (
    <UserList
      users={state.users}
      onUserClick={handleUserClick}
      onDeleteUser={handleDelete}
    />
  )
}
```

## API Endpoints

### Users API
```
GET    /api/users          - Get all users
GET    /api/users/:id      - Get user by ID
POST   /api/users          - Create new user
PUT    /api/users/:id      - Update user
DELETE /api/users/:id      - Delete user
```

### Teams API
```
GET    /api/teams          - Get all teams
GET    /api/teams/:id      - Get team by ID
POST   /api/teams          - Create new team
PUT    /api/teams/:id      - Update team
DELETE /api/teams/:id      - Delete team
```

### Permissions API
```
GET    /api/permissions           - Get all permissions
GET    /api/permissions/:id       - Get permission by ID
GET    /api/permissions/user/:userId - Get permissions for user
POST   /api/permissions           - Create new permission
PUT    /api/permissions/:id       - Update permission
DELETE /api/permissions/:id       - Delete permission
```

## File Structure

```
src/
├── types/
│   └── index.ts
├── context/
│   └── DashboardContext.tsx
├── components/
│   ├── Layout/
│   │   ├── Layout.tsx
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   ├── Users/
│   │   ├── UserList.tsx
│   │   ├── UserCard.tsx
│   │   ├── UserForm.tsx
│   │   └── UserDetails.tsx
│   ├── Teams/
│   │   ├── TeamList.tsx
│   │   ├── TeamCard.tsx
│   │   ├── TeamForm.tsx
│   │   └── TeamDetails.tsx
│   └── Permissions/
│       ├── PermissionList.tsx
│       └── PermissionCard.tsx
├── pages/
│   ├── DashboardHome.tsx
│   ├── UsersPage.tsx
│   ├── TeamsPage.tsx
│   └── PermissionsPage.tsx
├── App.tsx
└── main.tsx
```

## Styling Approach

- Use CSS Modules or styled-components for component-scoped styles
- Create a global theme file for colors, spacing, and typography
- Use flexbox/grid for layouts
- Implement responsive design with mobile-first approach

## Key Features

1. **User Management**
   - View all users
   - Create, edit, delete users
   - Assign users to teams
   - Set user roles (admin, member, viewer)

2. **Team Management**
   - View all teams
   - Create, edit, delete teams
   - View team members
   - Track team member count

3. **Permission Management**
   - View user permissions
   - Edit permissions (canEdit, canDelete, canView)
   - Assign permissions per team

4. **Dashboard Home**
   - Overview statistics
   - Recent activity
   - Quick actions
