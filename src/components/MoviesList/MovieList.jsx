import React, { useEffect, useState } from "react";
import "./MovieList.css";

import MovieCard from "./MovieCard";
import FilterGroup from "./FilterGroup";

const MovieList = ({type,title,emoji}) => {

  const [movies, setMovies] = useState([]);
  const [minRating, setMinRating] = useState(0);

  // default highest rating first
  const [sort, setSort] = useState({
    by: "vote_average",
    order: "desc"
  });

  // Fetch movies
  const fetchMovies = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${type}?api_key=183928bab7fc630ed0449e4f66ec21bd`
    );
    const data = await response.json();
    setMovies(data.results);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Rating filter
  const handleFilter = (rate) => {
    if (rate === minRating) {
      setMinRating(0);
    } else {
      setMinRating(rate);
    }
  };

  // Sorting change
  const handleSort = (e) => {
    const { name, value } = e.target;
    setSort((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Filter movies
  const filteredMovies = movies.filter(
    (movie) => movie.vote_average >= minRating
  );

  // Sort movies
  // Sort movies
const sortedMovies = [...filteredMovies].sort((a, b) => {
  if (sort.by === "default") return 0;

  const valueA = a[sort.by];
  const valueB = b[sort.by];

  if (valueA === valueB) return 0;

  if (sort.order === "asc") {
    return valueA > valueB ? 1 : -1;
  } else {
    return valueA < valueB ? 1 : -1;
  }
});

  return (
    <section className="movie_list" id={type}>

      <header className="align_center movie_list_header">

        <h2 className="align_center movie_list_heading">
          {title}{""}
          <img src={emoji} alt={`${emoji} icon`} className="navbar_emoji" />
        </h2>

        <div className="align_center movie_list_fs">

          <FilterGroup
            minRating={minRating}
            onRatingClick={handleFilter}
            ratings={[7, 6, 5]}
          />

          <select
            name="by"
            className="movie_sorting"
            onChange={handleSort}
            value={sort.by}
          >
            <option value="default">Sort By</option>
            <option value="release_date">Date</option>
            <option value="vote_average">Rating</option>
          </select>

          <select
            name="order"
            className="movie_sorting"
            onChange={handleSort}
            value={sort.order}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>

        </div>

      </header>

      <div className="movie_cards">

        {sortedMovies.length === 0 ? (
          <h2 style={{ color: "white" }}>No Movies Found</h2>
        ) : (
          sortedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        )}

      </div>

    </section>
  );
};

export default MovieList;