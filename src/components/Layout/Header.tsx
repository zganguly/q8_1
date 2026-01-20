import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h1>Team Management Dashboard</h1>
        </Link>
        <nav className="header-nav">
          <Link to="/users">Users</Link>
          <Link to="/teams">Teams</Link>
          <Link to="/permissions">Permissions</Link>
        </nav>
      </div>
    </header>
  )
}
