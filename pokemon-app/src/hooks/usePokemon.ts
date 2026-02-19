import { useState, useEffect, useCallback, useRef } from 'react';
import { pokemonService } from '../services/pokemonService';
import type { PokemonListItem, PokemonWithDetails } from '../types/pokemon.types';

interface UsePokemonListReturn {
    pokemonList: PokemonListItem[];
    loading: boolean;
    error: string | null;
    hasMore: boolean;
    loadMore: () => void;
    resetList: () => void;
}

interface UsePokemonDetailReturn {
    pokemon: PokemonWithDetails | null;
    loading: boolean;
    error: string | null;
}

export const usePokemonList = (initialLimit: number = 20): UsePokemonListReturn => {
    const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [totalCount, setTotalCount] = useState(0);
    
    // Используем useRef для отслеживания первого рендера
    const isInitialMount = useRef(true);

    const fetchPokemon = useCallback(async (currentOffset: number, isInitial: boolean = false) => {
        // Предотвращаем загрузку если уже загружаем или нет больше данных
        if (loading || (!hasMore && !isInitial)) return;
        
        setLoading(true);
        setError(null);
        
        try {
            const response = await pokemonService.getPokemonList(currentOffset, initialLimit);
            
            // Устанавливаем общее количество покемонов при первом запросе
            if (isInitial) {
                setTotalCount(response.count);
            }
            
            // Проверяем, есть ли еще данные для загрузки
            const newHasMore = response.next !== null;
            setHasMore(newHasMore);
            
            // Обновляем список покемонов
            setPokemonList(prev => {
                // При начальной загрузке заменяем список, иначе добавляем
                if (isInitial) {
                    return response.results;
                }
                // Проверяем на дубликаты
                const existingNames = new Set(prev.map(p => p.name));
                const newPokemon = response.results.filter(p => !existingNames.has(p.name));
                return [...prev, ...newPokemon];
            });
            
        } catch (err) {setError(err instanceof Error ? err.message : 'Failed to fetch Pokemon');
            console.error('Error fetching pokemon:', err);
        } finally {
            setLoading(false);
        }
    }, [initialLimit, loading, hasMore]);

    // Эффект для начальной загрузки
    useEffect(() => {
        setOffset(0);
        setPokemonList([]);
        setHasMore(true);
        fetchPokemon(0, true);
    }, []); // Пустой массив зависимостей - только при монтировании

    // Функция для загрузки следующих элементов
    const loadMore = useCallback(() => {
        if (!loading && hasMore) {
            const newOffset = offset + initialLimit;
            setOffset(newOffset);
            fetchPokemon(newOffset, false);
        }
    }, [loading, hasMore, offset, initialLimit, fetchPokemon]);

    // Функция для сброса списка
    const resetList = useCallback(() => {
        setOffset(0);
        setPokemonList([]);
        setHasMore(true);
        setError(null);
        fetchPokemon(0, true);
    }, [fetchPokemon]);

    return { 
        pokemonList, 
        loading, 
        error, 
        hasMore, 
        loadMore,
        resetList 
    };
};

export const usePokemonDetail = (name: string | undefined): UsePokemonDetailReturn => {
    const [pokemon, setPokemon] = useState<PokemonWithDetails | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!name) {
            setPokemon(null);
            return;
        }

        let isMounted = true;

        const fetchPokemonDetail = async () => {
            setLoading(true);
            setError(null);
            
            try {
                const data = await pokemonService.getPokemonWithDetails(name);
                if (isMounted) {
                    setPokemon(data);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err instanceof Error ? err.message : 'Failed to fetch Pokemon details');
                }
                console.error('Error fetching pokemon details:', err);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchPokemonDetail();

        return () => {
            isMounted = false;
        };
    }, [name]);

    return { pokemon, loading, error };
};
