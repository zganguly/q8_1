import { Link, useLocation } from 'react-router-dom'

export function Sidebar() {
  const location = useLocation()

  const isActive = (path: string) => {
    return location.pathname === path
  }

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <Link 
          to="/" 
          className={isActive('/') ? 'active' : ''}
        >
          Dashboard
        </Link>
        <Link 
          to="/users" 
          className={isActive('/users') || location.pathname.startsWith('/users/') ? 'active' : ''}
        >
          Users
        </Link>
        <Link 
          to="/teams" 
          className={isActive('/teams') || location.pathname.startsWith('/teams/') ? 'active' : ''}
        >
          Teams
        </Link>
        <Link 
          to="/permissions" 
          className={isActive('/permissions') || location.pathname.startsWith('/permissions/') ? 'active' : ''}
        >
          Permissions
        </Link>
      </nav>
    </aside>
  )
}
