import { createContext, useContext, useState, ReactNode } from 'react'
import { User, Team, Permission, DashboardState } from '../types'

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

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DashboardState>({
    users: [],
    teams: [],
    permissions: [],
    currentUser: null,
    isLoading: false,
    error: null
  })

  const updateTeamMemberCounts = (users: User[], teams: Team[]) => {
    const teamCounts = users.reduce((acc, user) => {
      if (user.teamId) {
        acc[user.teamId] = (acc[user.teamId] || 0) + 1
      }
      return acc
    }, {} as Record<string, number>)

    const updatedTeams = teams.map(team => ({
      ...team,
      memberCount: teamCounts[team.id] || 0
    }))

    localStorage.setItem('dashboard_teams', JSON.stringify(updatedTeams))
    return updatedTeams
  }

  const fetchUsers = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const stored = localStorage.getItem('dashboard_users')
      const users = stored ? JSON.parse(stored) : []
      setState(prev => {
        const updatedTeams = updateTeamMemberCounts(users, prev.teams)
        return { ...prev, users, teams: updatedTeams, isLoading: false }
      })
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to fetch users', isLoading: false }))
    }
  }

  const createUser = async (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const newUser: User = {
        ...userData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      const updatedUsers = [...state.users, newUser]
      localStorage.setItem('dashboard_users', JSON.stringify(updatedUsers))
      setState(prev => {
        const updatedTeams = updateTeamMemberCounts(updatedUsers, prev.teams)
        return {
          ...prev,
          users: updatedUsers,
          teams: updatedTeams,
          isLoading: false
        }
      })
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to create user', isLoading: false }))
    }
  }

  const updateUser = async (id: string, userData: Partial<User>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const updatedUsers = state.users.map(u => 
        u.id === id 
          ? { ...u, ...userData, updatedAt: new Date().toISOString() }
          : u
      )
      localStorage.setItem('dashboard_users', JSON.stringify(updatedUsers))
      setState(prev => {
        const updatedTeams = updateTeamMemberCounts(updatedUsers, prev.teams)
        return {
          ...prev,
          users: updatedUsers,
          teams: updatedTeams,
          isLoading: false
        }
      })
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to update user', isLoading: false }))
    }
  }

  const deleteUser = async (id: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const updatedUsers = state.users.filter(u => u.id !== id)
      localStorage.setItem('dashboard_users', JSON.stringify(updatedUsers))
      setState(prev => {
        const updatedTeams = updateTeamMemberCounts(updatedUsers, prev.teams)
        return {
          ...prev,
          users: updatedUsers,
          teams: updatedTeams,
          isLoading: false
        }
      })
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to delete user', isLoading: false }))
    }
  }

  const fetchTeams = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const stored = localStorage.getItem('dashboard_teams')
      const teams = stored ? JSON.parse(stored) : []
      setState(prev => ({ ...prev, teams, isLoading: false }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to fetch teams', isLoading: false }))
    }
  }

  const createTeam = async (teamData: Omit<Team, 'id' | 'createdAt' | 'updatedAt' | 'memberCount'>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const newTeam: Team = {
        ...teamData,
        id: Date.now().toString(),
        memberCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      const updatedTeams = [...state.teams, newTeam]
      localStorage.setItem('dashboard_teams', JSON.stringify(updatedTeams))
      setState(prev => ({
        ...prev,
        teams: updatedTeams,
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to create team', isLoading: false }))
    }
  }

  const updateTeam = async (id: string, teamData: Partial<Team>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const updatedTeams = state.teams.map(t => 
        t.id === id 
          ? { ...t, ...teamData, updatedAt: new Date().toISOString() }
          : t
      )
      localStorage.setItem('dashboard_teams', JSON.stringify(updatedTeams))
      setState(prev => ({
        ...prev,
        teams: updatedTeams,
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to update team', isLoading: false }))
    }
  }

  const deleteTeam = async (id: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const updatedTeams = state.teams.filter(t => t.id !== id)
      localStorage.setItem('dashboard_teams', JSON.stringify(updatedTeams))
      setState(prev => ({
        ...prev,
        teams: updatedTeams,
        isLoading: false
      }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to delete team', isLoading: false }))
    }
  }

  const fetchPermissions = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const stored = localStorage.getItem('dashboard_permissions')
      const permissions = stored ? JSON.parse(stored) : []
      setState(prev => ({ ...prev, permissions, isLoading: false }))
    } catch (error) {
      setState(prev => ({ ...prev, error: 'Failed to fetch permissions', isLoading: false }))
    }
  }

  const updatePermission = async (id: string, permissionData: Partial<Permission>) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }))
    try {
      const updatedPermissions = state.permissions.map(p => 
        p.id === id 
          ? { ...p, ...permissionData }
          : p
      )
      localStorage.setItem('dashboard_permissions', JSON.stringify(updatedPermissions))
      setState(prev => ({
        ...prev,
        permissions: updatedPermissions,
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

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }
  return context
}
