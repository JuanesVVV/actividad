import { BrowserRouter as Router, Route, Routes, Link } from 'react-router';
import './App.css'
import Equipo from './Equipo/index'
import Home from './Home/index'
import Favoritos from './Favoritos/index'
import Original from './Original/index'
import Informativa from './Informativa/index'
import Usuarios from './Usuarios/index'


function App() {

  return (
    <>

    <Router>
      
      <nav className='c-menu'>
        <Link to= "/home">Home</Link>
        <Link to= "/favoritos">Favoritos</Link>
      <Link to= "/original">Original</Link>
      <Link to= "/informativa">Informativa</Link>
      <Link to= "/usuarios">Usuarios</Link>
      <Link to= "/equipo">Equipo</Link>
      </nav>
      
        <Routes>
        <Route path="/Home" element={<Home />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/original" element={<Original />} />
        <Route path="/informativa" element={<Informativa />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/equipo/:equipo" element={<Equipo />} />
      </Routes>
    </Router>

    </>
  )
}

export default App
