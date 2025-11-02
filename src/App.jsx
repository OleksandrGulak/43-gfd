import { BrowserRouter, Routes, Route, NavLink } from 'react-router';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import './index.css';

const App = () => {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Головна</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>Про нас</NavLink>
        <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Контакти</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;