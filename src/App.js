import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Map from './pages/Map';
import Objectives from "./pages/Objectives";
import Unitati from "./pages/Unitati";
import UnitateDetalii from "./pages/UnitateDetalii";
import Cazari from './pages/Cazari';
import CastelePage from './pages/CastelePage';
import CazariLocalitate from './pages/CazariLocalitate';
import MuzeePage from './pages/MuzeePage';
import CascadePage from './pages/CascadePage';
import SmartRoutes from "./pages/SmartRoutes/SmartRoutes";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/map" element={<Map />} />
        <Route path="/objectives" element={<Objectives />} />
        <Route path="/unitati/:localitate" element={<Unitati />} />
        <Route path="/castele" element={<CastelePage />} />
        <Route path="/muzee" element={<MuzeePage />} />
        <Route path="/cascade" element={<CascadePage />} />
        <Route path="/unitate/:id" element={<UnitateDetalii />} />
        <Route path="/cazari" element={<Cazari />} />
        <Route path="/cazari-localitate" element={<CazariLocalitate />} />
        <Route path="/smart-trasee" element={<SmartRoutes />} />
      </Routes>
    </Router>
  );
}

export default App;
