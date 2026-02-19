import { useParams, Link } from 'react-router-dom';
import Loader from '../../components/Loader/Loader';
import { usePokemonDetail } from '../../hooks/usePokemon';
import './PokemonDetailPage.css';

const PokemonDetailPage = () => {
    const { name } = useParams<{ name: string }>();
    const { pokemon, loading, error } = usePokemonDetail(name);

    if (loading) return <Loader />;

    if (error || !pokemon) {
        return (
            <div className="error-container">
                <h2>Error</h2>
                <p>{error || 'Pokemon not found'}</p>
                <Link to="/pokemon" className="back-link">
                    ← Back to Pokemon List
                </Link>
            </div>
        );
    }

    return (
        <div className="pokemon-detail-page">
            <Link to="/pokemon" className="back-link">
                ← Back to Pokemon List
            </Link>

            <div className="pokemon-detail-card">
                <div className="pokemon-header">
                    <h1 className="pokemon-name">{pokemon.name}</h1>
                    <span className="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</span>
                </div>

                <div className="pokemon-content">
                    <div className="pokemon-image">
                        <img 
                            src={pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default} 
                            alt={pokemon.name}
                        />
                    </div>

                    <div className="pokemon-info">
                        <div className="info-section">
                            <h3>Description</h3>
                            <p className="description">{pokemon.description}</p>
                        </div>

                        <div className="info-section">
                            <h3>Basic Info</h3>
                            <div className="info-grid">
                                <div className="info-item">
                                    <span className="info-label">Height:</span>
                                    <span className="info-value">{pokemon.height / 10} m</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Weight:</span>
                                    <span className="info-value">{pokemon.weight / 10} kg</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Base Experience:</span>
                                    <span className="info-value">{pokemon.base_experience}</span>
                                </div>
                            </div>
                        </div>

                        <div className="info-section">
                            <h3>Types</h3>
                            <div className="types-list">
                                {pokemon.types.map(type => (
                                    <span key={type.type.name} className={`type-badge type-${type.type.name}`}>
                                        {type.type.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="info-section">
                            <h3>Abilities</h3>
                            <div className="abilities-list">
                                {pokemon.abilities.map(ability => (
                                    <span key={ability.ability.name} className="ability-badge">
                                        {ability.ability.name}
                                        {ability.is_hidden && ' (Hidden)'}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="info-section">
                            <h3>Base Stats</h3>
                            <div className="stats-list">
                                {pokemon.stats.map(stat => (
                                    <div key={stat.stat.name} className="stat-item">
                                        <span className="stat-name">{stat.stat.name}:</span>
                                        <span className="stat-value">{stat.base_stat}</span>
                                        <div className="stat-bar">
                                            <div 
                                                className="stat-bar-fill" 
                                                style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PokemonDetailPage;