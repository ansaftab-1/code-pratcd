import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="p-12 text-white text-center bg-white/10 rounded-2xl backdrop-blur-md shadow-md">
      <h1 className="text-5xl font-bold mb-6 text-emerald-400">
        About Us
      </h1>
      <p className="text-xl mb-10 text-slate-300">
        We build beautiful and fast web applications.
      </p>
      <Link 
        to="/" 
        className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-medium transition-colors inline-block"
      >
        ← Back to Home
      </Link>
    </div>
  );
};

export default About;
