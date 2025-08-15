// const API_KEY = "fe9ede50bbf5a87b4a73a67d2d474336b";  // put your actual API key here
// const BASE_URL = "https://api.themoviedb.org/3";  // TMDB API base url

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const SearchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.results;
};
