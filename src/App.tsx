import { NavLink, Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <div className="links">
          <NavLink to="/bai1" className={({isActive}) => isActive ? 'active' : ''}>Bài 1</NavLink>
          <NavLink to="/bai2" className={({isActive}) => isActive ? 'active' : ''}>Bài 2</NavLink>
          <NavLink to="/bai3" className={({isActive}) => isActive ? 'active' : ''}>Bài 3</NavLink>
        </div>
      </nav>
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">React</footer>
    </div>
  )
}