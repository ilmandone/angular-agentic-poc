import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

interface MovieResult {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  title: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  softcore: boolean;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

interface MovieSearchResponse {
  page: number;
  results: MovieResult[];
  total_pages: number;
  total_results: number;
}

const movieSchema = z.object({
  title: z.string().describe('Movie title'),
  original_title: z.string().describe('Original movie title'),
  original_language: z.string().describe('Original language'),
  overview: z.string().describe('Movie plot overview'),
  popularity: z.number().describe('Popularity rating'),
  poster_path: z.string().nullable().describe('Partial URL for the movie poster, null if not available'),
  release_date: z.string().describe('Release date (YYYY-MM-DD), empty if unknown'),
  vote_average: z.number().describe('Average vote, from 0 to 10'),
});

const outputSchema = z.object({
  movies: z.array(movieSchema).describe('Movies matching the search, empty if none was found'),
});

type OutputSchemaType = z.infer<typeof outputSchema>;

export const movieTool = createTool({
  id: 'get-movie',
  description: 'Search movies by name and get the list of matching movies with their details',
  inputSchema: z.object({
    search: z.string().describe('Movie name'),
  }),
  outputSchema,
  execute: async (inputData) => {
    return await getMovies(inputData.search);
  },
});

const getMovies = async (search: string): Promise<OutputSchemaType> => {
  const tmdbApiKey = process.env['TMDB_API_KEY'];
  if (!tmdbApiKey) throw new Error('No TMDB_API_KEY provided in env variables');

  const params = new URLSearchParams({ query: search, api_key: tmdbApiKey });
  const response = await fetch(`https://api.themoviedb.org/3/search/movie?${params}`);
  if (!response.ok) throw new Error(`TMDB request failed with status ${response.status}`);

  const data = (await response.json()) as MovieSearchResponse;

  return {
    movies: data.results.map((movie) => ({
      title: movie.title,
      original_title: movie.original_title,
      original_language: movie.original_language,
      overview: movie.overview,
      popularity: movie.popularity,
      poster_path: movie.poster_path,
      release_date: movie.release_date ?? '',
      vote_average: movie.vote_average,
    })),
  };
};
