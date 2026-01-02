import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DriverDashboard from './pages/DriverDashboard';
import ShipperDashboard from './pages/ShipperDashboard';

import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/driver-signup" element={<Signup />} />
            <Route path="/driver-dashboard" element={<DriverDashboard />} />
            <Route path="/shipper-dashboard" element={<ShipperDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
