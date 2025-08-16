import { useParams, Link } from "react-router-dom";
import { movies } from "../data";

const MovieDetails = () => {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) return <p className="text-white p-4">Movie not found.</p>;

  return (
    <div>
    <div className="min-h-screen bg-black p-8">
      <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
      <p className="mb-4">{movie.description}</p>
      <iframe
        className="w-full h-96 mb-6"
        src={movie.trailer}
        title="Movie Trailer"
        allowFullScreen
      />
      
    </div>
    <div className="m-">
        <Link to="/" className="text-blue-400 hover:underline">← Back to Home</Link>
    </div>
    </div>
  );
};

export default MovieDetails;
