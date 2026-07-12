import './App.css';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Aboutme from './Aboutme';
import Projects from './Projects';
import Contactme from './Contactme';
import Profile from './Profile';

function navClass({ isActive }) {
  return `nav-link${isActive ? ' active' : ''}`;
}

function App() {
  return (
    <div className="site">
      <nav className="navbar">
        <Link to="/" className="brand">
          <span className="brand-prompt">vishnu@sec</span>
          <span className="brand-tilde">:~$</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end className={navClass}>home</NavLink>
          <NavLink to="/about" className={navClass}>about</NavLink>
          <NavLink to="/projects" className={navClass}>projects</NavLink>
          <NavLink to="/contact" className={navClass}>contact</NavLink>
        </div>
      </nav>
      <main className="main">
        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/about" element={<Aboutme />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contactme />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Vishnu Nandyala. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;
