import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";

const Home = () => {
  const { userName, setUserName } = useContext(AppContext);
  return (
    <div className="p-12 text-white text-center bg-white/10 rounded-2xl backdrop-blur-md shadow-md">
      <h1 className="text-5xl font-bold mb-6 text-blue-400">Welcome Home</h1>
      <p className="text-xl mb-10 text-slate-300">
        Discover modern, dynamic routing with React Router DOM.
      </p>
      <h2>Name from context: {userName}</h2>
      <Link
        to="/about"
        className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-medium transition-colors inline-block"
      >
        Explore About Page →
      </Link>
    </div>
  );
};

export default Home;
