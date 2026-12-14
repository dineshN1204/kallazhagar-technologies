import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-6xl font-display font-bold text-navy">404</h1>
      <p className="text-slate-600 text-lg mt-4">Page not found.</p>
      <Link to="/" className="mt-8 inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-semibold transition">Go Home</Link>
    </div>
  );
}
