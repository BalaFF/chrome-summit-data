import { Routes, Route } from 'react-router-dom';
import Auth from './pages/Auth';
import Login from './pages/Login';
import MiniDashboard from './pages/MiniDashboard';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import HistoricalData from './pages/HistoricalData';
import Prediction from './pages/Prediction';
import Home from './pages/Home';

function App() {
  return (
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/login" element={<Login />} />
        <Route path="/minidashboard" element={<MiniDashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/historymin" element={<History />} />
        <Route path="/history" element={<HistoricalData />} />
        <Route path="/predict" element={<Prediction />} />
        <Route path="/" element={<Home />} />
      </Routes>
  );
}

export default App;
