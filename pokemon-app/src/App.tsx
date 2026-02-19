import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage/HomePage';
import PokemonListPage from './pages/PokemonListPage/PokemonListPage';
import PokemonDetailPage from './pages/PokemonDetailPage/PokemonDetailPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="pokemon" element={<PokemonListPage />} />
          <Route path="pokemon/:name" element={<PokemonDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;