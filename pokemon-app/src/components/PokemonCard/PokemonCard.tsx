import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './PokemonCard.css';
import { pokemonIdMap } from '../../utils/pokemonIds';

// В компоненте:
const getPokemonIdFromName = (name: string): number => {
    return pokemonIdMap[name] || 1;
};

interface PokemonCardProps {
    name: string;
    url: string;
}

const PokemonCard = ({ name }: PokemonCardProps) => {
    const [imageUrl, setImageUrl] = useState<string>('');
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        // Извлекаем ID покемона из URL или используем имя для формирования изображения
        const pokemonId = name; // В реальном приложении можно получить ID из URL
        setImageUrl(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${getPokemonIdFromName(name)}.png`);
    }, [name]);

    // Функция для получения ID покемона (временное решение)
    const getPokemonIdFromName = (name: string): number => {
        // Это временная заглушка.В реальном приложении ID должен приходить из API
        const idMap: {[key: string]: number} = {
            'bulbasaur': 1,
            'ivysaur': 2,
            'venusaur': 3,
            'charmander': 4,
            'charmeleon': 5,
            'charizard': 6,
            'squirtle': 7,
            'wartortle': 8,
            'blastoise': 9,
        };
        return idMap[name] || 1;
    };

    return (
        <Link to={`/pokemon/${name}`} className="pokemon-card-link">
            <div className="pokemon-card">
                <div className="pokemon-card-image">
                    {!imageError ? (
                        <img 
                            src={imageUrl} 
                            alt={name}
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        <div className="no-image">No Image</div>
                    )}
                </div>
                <div className="pokemon-card-content">
                    <h3 className="pokemon-name">{name}</h3>
                    <span className="view-details">View Details →</span>
                </div>
            </div>
        </Link>
    );
};

export default PokemonCard;

        