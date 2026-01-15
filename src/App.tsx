import { useState, useEffect } from 'react'
import { fetchData } from './utils/fetchData'
import './App.css'
import { Card } from './components/Card'
import { Navbar } from './components/Navbar'
import type { PokemonListResponse, PokemonListItem, Pokemon } from './types/pokeapi'

function App() {
  const endpoint = 'https://pokeapi.co/api/v2/pokemon/';
  const [nextPage, setNextPage] = useState<string | null>(null);
  const [previousPage, setPreviousPage] = useState<string | null>(null);
  const [loading, setIsLoading] = useState(true);
  const [pokemonData, setPokemonData] = useState<Pokemon[]>([]);

  useEffect(() => {
    loadPageData(endpoint);
  }, []);

  const loadPokemonData = async (data: PokemonListItem[]) => {
    const pokemonData = await Promise.all(
      data.map((item) => fetchData<Pokemon>(item.url))
    );
    setPokemonData(pokemonData);
  };

  const loadPageData = async (url: string) => {
    setIsLoading(true);
    const result = await fetchData<PokemonListResponse>(url);
    setNextPage(result.next);
    setPreviousPage(result.previous);
    if (result.results?.length) {
      await loadPokemonData(result.results);
    }
    setIsLoading(false);
  };

  const handlePageChange = (url: string | null) => {
    if (url) loadPageData(url);
  };
  return (
    <>
      <Navbar />
      {loading ? (<div className="flex justify-center items-center h-screen">Loading...</div>) : (<div className="grid grid-cols-4 gap-4 p-4">
        {pokemonData && pokemonData.length > 0 && pokemonData.map((item) => (
          <Card key={item.id} {...item} />
        ))}
      </div>)}
      <div className="flex justify-center items-center">
        <button 
          onClick={() => handlePageChange(previousPage)} 
          className="cursor-pointer bg-blue-500 text-white p-2 rounded-md m-4 disabled:bg-gray-500 disabled:cursor-not-allowed" 
          disabled={!previousPage}
        >
          Previous
        </button>
        <button 
          onClick={() => handlePageChange(nextPage)} 
          className="cursor-pointer bg-blue-500 text-white p-2 rounded-md m-4 disabled:bg-gray-500 disabled:cursor-not-allowed" 
          disabled={!nextPage}
        >
          Next
        </button>
      </div>
    </>
  )
}

export default App
