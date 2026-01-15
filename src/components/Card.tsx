import type { Pokemon } from '../types/pokeapi';


export const Card = ({ name, url, sprites, types, weight, height, abilities }: Pokemon) => {
   
    return (
        <div className=" p-4 bg-gray-100 rounded-lg flex justify-center flex-wrap">
            <div className="flex items-center justify-center">
                <img src={sprites.front_default || ''} alt={name} />
            </div>
            <h2 className="text-lg font-bold w-full text-center">{name}</h2>
            <p className="text-sm text-gray-500 w-full text-center">{url}</p>
            {types.map((type,i) => (
                <div key={i} className="text-sm text-gray-500">{type.type.name}</div>
            ))}
            <p className="text-sm text-gray-500 w-full text-center">Weight: {weight}</p>
            <p className="text-sm text-gray-500 w-full text-center">Height: {height}</p>
            <p className="text-sm text-gray-500 w-full text-center">Abilities: {abilities.map((item) => item.ability.name).join(', ')}</p>
        </div>
    );
};
