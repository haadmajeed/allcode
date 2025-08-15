import React, { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';
import Laptop from "../components/Laptop"; // adjust path as needed

import "../css/Home.css";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/animated-movies")
      .then(res => res.json())
      .then(setMovies);
  }, []);
 //this prevents the name from restoring
  const handleSearch = (e) => {
    e.preventDefault();
  };
    
  //.filter() method in javaScript creates a new array containing only the elements that pass a test you define.
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className='home'>
      <form onSubmit={handleSearch} className='search-form'>
        <input
          type="text"
          placeholder='Search for movies'
          className='search-input'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className='search-button'>Search</button>
        

      </form>

      <div className='movies-grid' style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {
          filteredMovies.map(movie => (
            <MovieCard movie={movie} key={movie.id} />
          ))
        }
      </div>
    </div>
  );
};

export default Home;
