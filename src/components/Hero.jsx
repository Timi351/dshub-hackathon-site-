import { Link } from "react-router-dom";

// Bulletin-board style stat cards — replace numbers/labels with your own

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner relative">
        <div className="hero-copy">
          {/* Replace eyebrow, headline and paragraph with your own copy */}
          <span className="eyebrow">Reimagine Tech Learning</span>

          <h1>
            Create your Future <em classname = "text-[#B0E5FB]">Today</em>
          </h1>

          <p>
            Join innovators, dreamers, tech creators and problem solvers at
            Dshub Hackathon 2025.
          </p>

          <div className="hero-actions">
            <Link to="/about" className="btn btn-primary">
              Register Now
            </Link>

            <Link to="/sponsor" className="btn btn-ghost">
              View the Program
            </Link>
          </div>
        </div>

        {/* Background Circle */}
        <>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#003C55] opacity-40 blur-2xl"></div>

          <div className="absolute right-24 top-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-blue-500 opacity-30 blur-xl"></div>
        </>

        {/* Hero Image */}
        <div className="heroImg-container relative z-10">
          <img
            src="/Hero Image.png"
            alt="Hero"
            className="w-full h-auto right-[-40px]"
          />
        </div>
      </div>
    </section>
  );
}
