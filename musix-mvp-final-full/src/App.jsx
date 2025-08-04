import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Playlist from './pages/Playlist';

export default function App() {
  return (
    <>
      <nav className="p-4 flex justify-between bg-gray-900">
        <Link to="/" className="text-2xl font-bold">
          Musi<span className="text-red-500">X</span>
        </Link>
        <div className="space-x-4">
          <Link to="/playlist">Playlist</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/playlist" element={<Playlist />} />
      </Routes>
    </>
  );
}
