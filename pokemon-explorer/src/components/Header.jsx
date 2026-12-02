import { Link, NavLink } from "react-router-dom";

function Header({ favoritesCount }) {
  return (
    <header className="header">
      <div className="header-content">

        <Link to="/" className="logo">
          <span className="logo-icon">◉</span>

          <h1>
            POKE<span>DEX</span>
          </h1>
        </Link>

        <nav className="header-nav">
          <NavLink to="/" end>
            HOME
          </NavLink>

          <NavLink to="/favorites">
            ♥ FAVORITES ({favoritesCount})
          </NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Header;

