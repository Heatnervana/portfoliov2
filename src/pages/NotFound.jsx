import { Link } from "react-router-dom";
import "../contact.css";

export const NotFound = () => (
  <main className="lost">
    <div className="lost-trace" aria-hidden="true">
      <span />
      <span />
    </div>
    <h1 className="stop-title">Page not found</h1>
    <p className="lead">The link may be old, or the address may have a typing mistake.</p>
    <Link to="/" className="btn btn-solid mt-6">
      Back to the portfolio
    </Link>
  </main>
);
