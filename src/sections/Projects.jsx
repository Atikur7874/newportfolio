import Container from "../components/Container";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";

import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 border-t border-white/10">
      <Container>
        <SectionTitle
          smallTitle="Projects"
          title="Selected work and development projects."
        />

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              tech={project.tech}
              liveLink={project.liveLink}
              githubLink={project.githubLink}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
