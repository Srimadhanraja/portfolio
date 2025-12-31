import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const HeroSection = () => {
  const roles = ["Full Stack Developer", "Data Enthusiast", "Mobile App Developer"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="flex-1 flex items-center justify-center px-6 md:px-12 lg:px-20 py-12">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Profile Image */}
        <div className="flex justify-center lg:justify-end animate-slide-up">
          <div className="relative">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden bg-muted shadow-2xl">
              <img
                src="/profile.png"
                alt="ASMR"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            {/* Subtle shadow effect */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-button-yellow/20 via-transparent to-button-teal/20 -z-10 blur-2xl"></div>
          </div>
        </div>

        {/* Content */}
        <div className="text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 animate-fade-in">
            SRIMADHANRAJA A
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 animate-fade-in-delay-1 min-h-[3rem] flex items-center justify-center lg:justify-start">
            <span 
              className={`inline-block transition-all duration-700 ${
                isAnimating 
                  ? currentRoleIndex === 0 
                    ? 'opacity-0 -translate-x-10 rotate-3' 
                    : currentRoleIndex === 1
                    ? 'opacity-0 translate-y-5 scale-90'
                    : 'opacity-0 translate-x-10 -rotate-3'
                  : 'opacity-100 translate-x-0 translate-y-0 rotate-0 scale-100'
              } text-teal-600`}
            >
              {roles[currentRoleIndex]}
            </span>
          </h2>

          {/* Colorful Pill Buttons */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in-delay-3">
            <Link to="/resume" className="pill-button pill-yellow">
              Profile
            </Link>
            <Link to="/projects" className="pill-button pill-coral">
              Projects
            </Link>
            <Link to="/contact" className="pill-button pill-teal">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
