import Container from "../components/Container";
import SectionTitle from "../components/SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 border-t border-white/10">
      <Container>
        <SectionTitle
          smallTitle="Contact"
          title="Let’s build something together."
        />

        <div className="max-w-2xl">
          <p className="text-gray-400 text-lg leading-relaxed">
            I’m currently open to freelance opportunities, collaborations, and
            full-time roles. If you have a project in mind or just want to
            connect, feel free to reach out.
          </p>

          {/* Contact Links */}
          <div className="mt-10 flex flex-col gap-4">
            <a
              href="mailto:your@email.com"
              className="text-white text-lg hover:text-gray-300 transition"
            >
              aratiiq.rahman@gmail.com
            </a>

            <a
              href="https://github.com/Atikur7874"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/atikur-rahman-atik-737524289?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
