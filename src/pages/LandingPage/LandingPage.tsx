import { Link } from "react-router-dom";
import { useEffect } from "react";
import LandingPageImage from "@/assets/LandingPageImages/LandingPageImg.jpg"
import AboutUs from "@/pages/LandingPage/AboutUs";
import Footer from "@/components/Footer";

const LandingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div 
        className="relative flex-1 flex items-center justify-center bg-cover bg-center py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("${LandingPageImage}")`,
          minHeight: '80vh',
        }}
      >
        <div className="text-center text-white max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Welcome to NirogGyan Hospital</h1>
          <p className="text-xl md:text-2xl mb-10">Your Health is Our Top Priority</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/doctors" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300"
            >
              Find a Doctor
            </Link>
            <a 
              href="#about" 
              className="bg-white hover:bg-gray-100 text-blue-600 font-bold py-3 px-8 rounded-lg text-lg transition duration-300"
            >
              About Us
            </a>
          </div>
        </div>
      </div>

      {/* About Section */}
      <AboutUs />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;