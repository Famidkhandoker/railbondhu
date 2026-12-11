import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

export default function ComingNext() {
  const { pathname, search } = useLocation();
  return (
    <>
      <Navbar />
      <main className="container-page py-32 text-center">
        <p className="text-sm text-ink-mute">{pathname}{search}</p>
        <h1 className="mt-3 text-3xl font-medium">This screen is coming next.</h1>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </main>
    </>
  );
}
