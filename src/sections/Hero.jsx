import profileImage from "../assets/Atik_portfolio.png";
import Container from "../components/Container";

export default function Hero() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side */}
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-gray-400 mb-4">
              MERN Stack Developer
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05]">
              Building modern web experiences for businesses and brands.
            </h1>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed max-w-2xl">
              I’m Atikur Rahman, a CSE graduate from UIU and a full-stack
              developer focused on creating scalable, user-friendly web
              applications using MongoDB, Express, React, and Node.js.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="bg-white text-black px-6 py-3 rounded-full font-medium hover:opacity-90 transition"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="border border-white/20 text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-black transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center lg:justify-end">
            <img
              src={profileImage}
              alt="Atikur Rahman"
              className="max-w-[500px] w-full h-auto"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
