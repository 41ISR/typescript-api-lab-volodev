import { apiClient } from './apiClient';
import type { 
    PokemonListResponse, 
    Pokemon, 
    PokemonSpecies,
    PokemonWithDetails 
} from '../types/pokemon.types';

class PokemonService {
    async getPokemonList(offset: number = 0, limit: number = 20): Promise<PokemonListResponse> {
        return apiClient.get<PokemonListResponse>('/pokemon', { offset, limit });
    }

    async getPokemonByName(name: string): Promise<Pokemon> {
        return apiClient.get<Pokemon>(`/pokemon/${name}`);
    }

    async getPokemonSpecies(id: number): Promise<PokemonSpecies> {
        return apiClient.get<PokemonSpecies>(`/pokemon-species/${id}`);
    }

    async getPokemonWithDetails(name: string): Promise<PokemonWithDetails> {
        try {
            const pokemon = await this.getPokemonByName(name);
            const species = await this.getPokemonSpecies(pokemon.id);
            
            const englishDescription = species.flavor_text_entries.find(
                entry => entry.language.name === 'en'
            );

            return {
                ...pokemon,
                description: englishDescription?.flavor_text.replace(/\f/g, ' ') || 'No description available'
            };
        } catch (error) {
            console.error(`Error fetching details for ${name}:`, error);
            throw error;
        }
    }
}

export const pokemonService = new PokemonService();
