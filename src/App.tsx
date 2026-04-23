import { useState, useEffect } from 'react';
import PokemonList from './components/PokemonList';
import type { PokemonListItem, PokemonListResponse } from './types/pokemon';

function App() {
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Memoria para la paginación (empieza en 0)
  const [offset, setOffset] = useState<number>(0);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        setLoading(true);
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`);
        const data: PokemonListResponse = await respuesta.json();
        setPokemons(data.results);
      } catch (err) {
        setError("Hubo un error al cargar los datos.");
      } finally {
        setLoading(false);
      }
    };
    fetchPokemons();
  }, [offset]); //si cambia el numero vuelve a correr el fetch

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-red-600">UTN-DEX</h1>

      <div className="max-w-md mx-auto mb-6">
        <input
          type="text"
          placeholder="Buscar pokémon en esta página..."
          className="w-full p-3 border-2 border-gray-300 rounded-xl shadow-sm focus:outline-none focus:border-blue-500 transition-colors"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
      </div>

      
      <div className="flex justify-center items-center gap-6 mb-8"> 
        <button 
          onClick={() => setOffset(offset - 20)}
          //Bloqueamos en la primer pagina el anterior
          disabled={offset === 0}
          className={`px-6 py-2 rounded-lg font-bold text-white transition-colors ${
            offset === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
          }`}
        >
          Anterior
        </button>  
        <span className="font-bold text-gray-600">
          Página {(offset / 20) + 1} 
        </span>

        <button 
          onClick={() => setOffset(offset + 20)}
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg font-bold text-white transition-colors"
        >
          Siguiente
        </button>
      </div>

      {loading && <p className="text-center font-bold text-gray-500">Cargando...</p>}
      {error && <p className="text-center text-red-500 font-bold">{error}</p>}

      {!loading && !error && (
        <PokemonList 
          pokemons={filteredPokemons} 
          selected={selected} 
          onSelect={setSelected} 
        />
      )}
      
      {!loading && filteredPokemons.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No se encontraron Pokémon con ese nombre.</p>
      )}
    </div>
  );
}

export default App;