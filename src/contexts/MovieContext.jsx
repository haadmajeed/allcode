import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)
//children is everything inside a component
export const MovieProvider = ({ children }) => {
    const [favourites, setFavourites] = useState([])

    useEffect(() => {
        const storedFav = localStorage.getItem("favourites")
        //to read we need to convert from string to array so we use parse
        if (storedFav) setFavourites(JSON.parse(storedFav))

    }, [])

    useEffect(() => {
        // to store the array in local sotrage it msut be a string array not allowed 
        //so we neeed to covnert itno string first to word
        localStorage.setItem("favourites", JSON.stringify(favourites))
    }, [favourites])

    const addToFavourites = (movie) => {
        //this is how to add value when we have a array
        setFavourites(prev => [...prev, movie])
    }
    const removeFromFavourites = (movieId) => {
        setFavourites(prev => prev.filter(movies => movies.id !== movieId))
    }
    const isFavourite = (movieId) => {
        return favourites.some(movie => movie.id === movieId)
    }
    const value = {
        favourites,
        addToFavourites,
        removeFromFavourites,
        isFavourite
    }
  //as we have movieCOntext in app.jsx so this value is now globally avalible
    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}