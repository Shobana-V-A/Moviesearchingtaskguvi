import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchMovieDetails } from '../services/api';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. Initialize user rating from localStorage if it exists
  const [userRating, setUserRating] = useState(() => {
    const savedRating = localStorage.getItem(`rating-${id}`);
    return savedRating ? parseInt(savedRating, 10) : 0;
  });

  useEffect(() => {
    const getDetails = async () => {
      try {
        const data = await fetchMovieDetails(id);
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getDetails();
  }, [id]);

  // 2. Function to handle clicking a star
  const handleRate = (ratingValue) => {
    setUserRating(ratingValue);
    // Save to browser memory so it persists!
    localStorage.setItem(`rating-${id}`, ratingValue);
  };

  if (loading) return <div className="text-center mt-10 text-xl">Loading Details...</div>;
  if (error) return <div className="text-center mt-10 text-xl text-red-400">{error}</div>;
  if (!movie) return null;

  return (
    <div className="max-w-5xl mx-auto bg-gray-800 rounded-xl overflow-hidden shadow-lg p-6 md:p-10 mt-8">
      <Link to="/" className="text-yellow-400 hover:underline mb-6 inline-block">
        &larr; Back to Search
      </Link>
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'}
          alt={movie.Title}
          className="w-full md:w-1/3 rounded-lg shadow-md object-cover"
        />
        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-4xl font-bold">{movie.Title}</h1>
          </div>

          <p className="text-gray-400 text-sm mb-6">
            {movie.Year} • {movie.Rated} • {movie.Runtime} • {movie.Genre}
          </p>

          {/* 3. The Interactive Star Rating UI */}
          <div className="mb-6 bg-gray-700 p-4 rounded-lg inline-block">
            <h3 className="text-sm text-gray-300 font-semibold mb-2 uppercase tracking-wider">Rate this movie</h3>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  onClick={() => handleRate(star)}
                  xmlns="http://www.w3.org/2000/svg"
                  // Fill the star if its value is less than or equal to the user's rating
                  fill={star <= userRating ? "currentColor" : "none"}
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  // Tailwind classes for smooth color transitions and hover effects
                  className={`w-8 h-8 cursor-pointer transition-colors duration-200 ${star <= userRating
                    ? "text-yellow-400"
                    : "text-gray-500 hover:text-yellow-200"
                    }`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-2">Plot</h3>
            <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <span className="font-bold text-gray-400">Director:</span> {movie.Director}
            </div>
            <div>
              <span className="font-bold text-gray-400">Cast:</span> {movie.Actors}
            </div>
            <div>
              <span className="font-bold text-gray-400">Box Office:</span> {movie.BoxOffice}
            </div>
            <div>
              <span className="font-bold text-gray-400">Awards:</span> {movie.Awards}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4">Critic Ratings</h3>
            <div className="flex flex-wrap gap-4">
              {movie.Ratings.map((rating, index) => (
                <div key={index} className="bg-gray-700 px-4 py-2 rounded-lg text-sm">
                  <span className="font-bold text-yellow-400 block">{rating.Source}</span>
                  {rating.Value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;