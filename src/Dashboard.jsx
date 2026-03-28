import { NavLink, Outlet } from 'react-router-dom'

function Dashboard() {
  return (
    <main className="container">
      <header className="header">
        <h1>Data Fetch Dashboard</h1>
        <p>Switch between local JSON, users API, and fake API posts.</p>
      </header>

      <nav className="nav-links" aria-label="Dashboard navigation">
        <NavLink
          to="/local-users"
          className={({ isActive }) => `nav-btn nav-link ${isActive ? 'active' : ''}`}
        >
          Local Users
        </NavLink>
        <NavLink
          to="/users-api"
          className={({ isActive }) => `nav-btn nav-link ${isActive ? 'active' : ''}`}
        >
          Users API
        </NavLink>
        <NavLink
          to="/fake-api-posts"
          className={({ isActive }) => `nav-btn nav-link ${isActive ? 'active' : ''}`}
        >
          Fake API Posts
        </NavLink>
      </nav>

      <Outlet />
    </main>
  )
}

export default Dashboard