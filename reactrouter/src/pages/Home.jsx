import MovieCard from "../components/MovieCard";
import { movies } from "../data";

const Home = () => (
  <div className="min-h-screen bg-black p-8">
    <h1 className="text-3xl font-bold mb-6">Herny Movie App</h1>
    <div className="flex flex-wrap gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  </div>
);

export default Home;
