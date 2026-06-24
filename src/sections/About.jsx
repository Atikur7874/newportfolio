import Container from "../components/Container";
import SectionTitle from "../components/SectionTitle";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-white/10">
      <Container>
        <SectionTitle
          smallTitle="About"
          title="Passionate about building clean and scalable digital products."
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side */}
          <div>
            <p className="text-gray-300 leading-relaxed text-lg">
              I’m a MERN stack developer and CSE graduate from UIU, focused on
              developing modern web applications with clean user experiences and
              scalable backend systems.
            </p>
          </div>

          {/* Right Side */}
          <div>
            <p className="text-gray-400 leading-relaxed">
              I enjoy transforming ideas into real-world products using
              technologies like React, Node.js, Express, and MongoDB. My goal is
              to create fast, accessible, and impactful digital experiences for
              businesses, startups, and brands.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
