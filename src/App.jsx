import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Favourites from './pages/Favourites.jsx';
import { MovieProvider } from './contexts/MovieContext.jsx';
import NavBar from "./components/NavBar.jsx"
import "../src/css/NavBar.css"
function App() {
  return (
    <MovieProvider>
    <Router>
      <NavBar classname="navbar"/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </Router>
    </MovieProvider>
  );
}

export default App;
