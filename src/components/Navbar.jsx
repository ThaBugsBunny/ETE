import { Link, NavLink, useNavigate } from 'react-router-dom'

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate()
  const logout = () => { onLogout(); navigate('/') }
  return <header className="navbar"><Link to="/" className="brand"><span className="brand-mark">i</span><span>Idea<span>Hub</span></span></Link><nav><NavLink to="/">Explore</NavLink><NavLink to="/dashboard">Insights</NavLink>{user && <NavLink to="/bookmarks">Saved</NavLink>}</nav><div className="nav-account">{user ? <><span className="user-name">{user.name}</span><button onClick={logout} className="outline-button">Sign out</button></> : <><Link to="/login" className="nav-login">Sign in</Link><Link to="/register" className="primary-button">Join hub</Link></>}</div></header>
}
