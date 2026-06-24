export default function ProjectCard({
  title,
  description,
  tech,
  liveLink,
  githubLink,
}) {
  return (
    <div className="border border-white/10 rounded-3xl p-6 md:p-8 hover:border-white/20 transition">
      {/* Title */}
      <h3 className="text-2xl font-semibold text-white">{title}</h3>

      {/* Description */}
      <p className="mt-4 text-gray-400 leading-relaxed">{description}</p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-3 mt-6">
        {tech.map((item, index) => (
          <span
            key={index}
            className="text-sm px-4 py-2 rounded-full border border-white/10 text-gray-300"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-6 mt-8">
        <a
          href={liveLink}
          className="text-white hover:text-gray-300 transition"
        >
          Live Preview
        </a>

        <a
          href={githubLink}
          className="text-gray-400 hover:text-white transition"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
