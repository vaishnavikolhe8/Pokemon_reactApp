export const PokemonCards = ({ pokeData }) => {
    return (<>
        <li className="pokemon-card">
            <figure>
                <img src={pokeData.sprites.other.dream_world.front_default} alt="" className="pokemon-image" />
            </figure>
            <h1 className="pokemon-name">{pokeData.name}</h1>

            <div className="pokemmon-info pokemon-highlight">
                <p>
                    {
                        pokeData.types.map((curType) => curType.type.name).join(", ")
                    }
                </p>
            </div>

            <div className="grid-three-cols">
                <p className="pokemon-info">
                    <span>Height : </span>{pokeData.height}
                </p>
                <p className="pokemon-info">
                    <span>Weight : </span>{pokeData.weight}
                </p>
                <p className="pokemon-info">
                    <span>Speed : </span>{pokeData.stats[5].base_stat}
                </p>
            </div>

            <div className="grid-three-cols">
                <div className="pokemon-info">
                    <p>{pokeData.base_experience}</p>
                    <span>Experience : </span>
                </div>
                <div className="pokemon-info">
                    <p>{pokeData.stats[1].base_stat}</p>
                    <span>Attack : </span>
                </div>
                <div className="pokemon-info">
                    <p>
                        {pokeData.abilities.map((ele) => ele.ability.name).slice(0, 1).join(", ")}
                    </p>
                    <span>Ability : </span>
                </div>
            </div>
            
        </li>
    </>)
}