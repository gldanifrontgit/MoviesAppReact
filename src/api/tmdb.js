const baseUrl = import.meta.env.VITE_API_BASE_URL;
const apiKey = import.meta.env.VITE_TMDB_API_KEY;
const img_url = import.meta.env.VITE_IMG_PATH;

const request = async (path) => {
  const response = await fetch(`${baseUrl}${path}?api_key=${apiKey}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const getPopularMovies = async () => {
  const data = await request(`/movie/popular`);
  return data.results;
};

export const getMovieById = async (id) => {
  const data = await request(`/movie/${id}`);
  return data;
};

export const posterUrl = (path) => {
  return path ? `${img_url}${path}` : null;
};
