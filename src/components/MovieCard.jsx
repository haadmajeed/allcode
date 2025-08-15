import React from "react";
import { useMovieContext } from "../contexts/MovieContext";

const MovieCard = ({ movie }) => {
  const { isFavourite, addToFavourites, removeFromFavourites } = useMovieContext();

  const favourite = isFavourite(movie.id);

  const toggleFav = () => {
    if (favourite) {
      removeFromFavourites(movie.id);
    } else {
      addToFavourites(movie);
    }
  };

  return (
    <div
      key={movie.id}
      style={{
        border: "1px solid #ddd",
        padding: "10px",
        width: "200px",
        textAlign: "center",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "400px",
      }}
    >
      <img
        src={movie.url}
        alt={movie.title}
        style={{ width: "100%", height: "300px", objectFit: "cover" }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "10px",
        }}
      >
        <h2 style={{ fontSize: "1.2rem", margin: 0, textAlign: "left", flex: 1 }}>
          {movie.title}
        </h2>

        <button
          onClick={toggleFav}
          style={{
            cursor: "pointer",
            background: "none",
            border: "none",
            fontSize: "1.5rem",
            color: favourite ? "red" : "#ccc",
            marginLeft: "10px",
          }}
          aria-label={favourite ? "Remove from favorites" : "Add to favorites"}
        >
          {favourite ? "❤️" : "🤍"}
        </button>
      </div>

      <p style={{ color: "#666", marginTop: "5px" }}>{movie.release_date}</p>
    </div>
  );
};

export default MovieCard;
