import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="main-content">
      <section className="hero">
        <h1>404</h1>
        <p>Oops! This page doesn't exist.</p>

        <Link to="/">Return to Pokédex</Link>
      </section>
    </main>
  );
}

export default NotFound;
