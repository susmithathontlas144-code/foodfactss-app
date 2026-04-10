import { NavLink } from 'react-router-dom'
function NavBar({ savedCount }) {
function NavBar() {
  return (
    <nav className="navbar">
      <h2>🥗 FoodFacts</h2>

      <NavLink to="/">Search</NavLink>
      <NavLink to="/saved">
  Saved {savedCount > 0 && <span className="badge">{savedCount}</span>}
</NavLink>

    </nav>
  )
}
}
export default NavBar