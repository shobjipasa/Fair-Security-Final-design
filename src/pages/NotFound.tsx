import { Link } from 'react-router-dom';
import { useTitle } from '../lib/motion';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <header className="page-header night page-header--short">
      <div className="container">
        <h1 className="display-s page-title">This page isn’t on the roster</h1>
        <p className="lead">The link may be old or mistyped. Start again from home.</p>
        <div className="actions">
          <Link to="/" className="btn btn-primary">
            Go to the home page
          </Link>
        </div>
      </div>
    </header>
  );
}
