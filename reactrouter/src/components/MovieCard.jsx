import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => (
  <div className="bg-gray-800 rounded p-4 shadow w-64">
    <img src={movie.posterURL} alt={movie.title} className="w-full h-80 object-cover rounded" />
    <h2 className="text-xl font-bold mt-2">{movie.title}</h2>
    <p className="text-sm text-gray-400">Rating: {movie.rating}/5</p>
    <Link
      to={`/movie/${movie.id}`}
      className="inline-block mt-2 text-blue-400 hover:underline"
    >
      View Details
    </Link>
  </div>
);

export default MovieCard;
