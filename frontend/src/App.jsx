import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Loans from './pages/Loans'
import LoanDetail from './pages/LoanDetail'
import Simulate from './pages/Simulate'
import OnChain from './pages/OnChain'
import Profile from './pages/Profile'
import Login from './pages/Login'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <header className="flex items-center gap-4 p-4 bg-white shadow">
          <Link to="/" className="font-semibold">RepayX</Link>
          <nav className="flex gap-3 text-sm">
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/loans">Loans</Link>
            <Link to="/simulate">Simulate</Link>
            <Link to="/onchain">Blockchain</Link>
            <Link to="/profile">Profile</Link>
          </nav>
          <div className="ml-auto"><Link to="/login">Login</Link></div>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/loans" element={<Loans />} />
            <Route path="/loans/:id" element={<LoanDetail />} />
            <Route path="/simulate" element={<Simulate />} />
            <Route path="/onchain" element={<OnChain />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
