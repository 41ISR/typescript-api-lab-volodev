import { useEffect, useRef, useCallback } from 'react';
import PokemonCard from '../../components/PokemonCard/PokemonCard';
import Loader from '../../components/Loader/Loader';
import { usePokemonList } from '../../hooks/usePokemon';
import './PokemonListPage.css';

const PokemonListPage = () => {
    const { pokemonList, loading, error, hasMore, loadMore } = usePokemonList(20);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const loadingRef = useRef<HTMLDivElement>(null);

    // Функция для обработки пересечения
    const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
        const [target] = entries;
        if (target.isIntersecting && hasMore && !loading) {
            loadMore();
        }
    }, [hasMore, loading, loadMore]);

    useEffect(() => {
        const element = loadingRef.current;
        if (!element) return;

        // Создаем новый IntersectionObserver
        observerRef.current = new IntersectionObserver(handleObserver, {
            root: null,
            rootMargin: '20px',
            threshold: 0.1
        });

        // Начинаем наблюдение за элементом
        observerRef.current.observe(element);

        // Очистка при размонтировании
        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, [handleObserver]);

    if (error) {
        return (
            <div className="error-container">
                <h2>Error</h2>
                <p>{error}</p>
                <button onClick={() => window.location.reload()} className="retry-button">
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="pokemon-list-page">
            <h1 className="page-title">Pokémon List</h1>
            
            {pokemonList.length === 0 && !loading && !error ? (
                <div className="empty-state">
                    <p>No Pokémon found</p>
                </div>
            ) : (
                <>
                    <div className="pokemon-grid">
                        {pokemonList.map((pokemon) => (
                            <PokemonCard 
                                key={pokemon.name} 
                                name={pokemon.name} 
                                url={pokemon.url} 
                            />
                        ))}
                    </div>

                    {/* Элемент для отслеживания скролла */}
                    <div ref={loadingRef} className="loading-trigger">
                        {loading && <Loader />}
                        {!hasMore && pokemonList.length > 0 && (
                            <p className="end-message">You've caught all Pokémon! 🎉</p>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default PokemonListPage;
