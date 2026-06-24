import Container from "../components/Container";
import SectionTitle from "../components/SectionTitle";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section className="py-20 md:py-28 border-t border-white/10">
      <Container>
        <SectionTitle
          smallTitle="Skills"
          title="Technologies and tools I work with."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skillGroup) => (
            <div
              key={skillGroup.category}
              className="border border-white/10 rounded-2xl p-6"
            >
              {/* Category */}
              <h3 className="text-white text-xl font-semibold mb-4">
                {skillGroup.category}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-white/5 text-gray-300 text-sm border border-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
