import { useEffect, useState } from 'react'
import './index.css'
import { PokemonCards } from './PokemonCards'

export const Pokemon = () => {

  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,setError] = useState(null);
  const [search,setSearch] = useState("")

  const API = "https://pokeapi.co/api/v2/pokemon?limit=424";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API)
      const data = await res.json()
      // console.log(data);

      const detailedData = data.results.map(async (curEle) => {
        const data = await (await fetch(curEle.url)).json()
        return data;
      })
      // console.log(detailedData); //returns promise
      
      const detailedPromiseData = await Promise.all(detailedData)
      console.log(detailedPromiseData); //obj
      setPokemon(detailedPromiseData);
      setLoading(false)


    } catch (error) {
      console.log(error);
      setLoading(false);
      setError(error)
    }
  }


  useEffect(() => {
    fetchPokemon();
  }, [])


  const searchData = pokemon.filter((curEle)=>{
    return curEle.name.toLowerCase().includes(search.toLowerCase())
  })
  
  if (loading) {
    return (
      <div>
        <h1>LOaDing....</h1>
      </div>
    )
  }
  

  if (error) {
    return (
      <div>
        <h1>{error.message}</h1>
      </div>
    )
    
  }

  return (<>

    <section className="container">

      <header>
        <h1>Let's Catch 'em</h1>
      </header>



      <div className="pokemon-search">
        <input type="text" placeholder='Search Pokemon' value={search} onChange={(e)=>setSearch(e.target.value)}/>
      </div>



      <div>
        <ul className='cards'>
          {
            searchData.map((curEle) => {
              return <PokemonCards key={curEle.id} pokeData={curEle}></PokemonCards>
            })
          }
        </ul>
      </div>

    </section>
  </>)
}