export default function SectionTitle({ smallTitle, title }) {
  return (
    <div className="mb-12">
      <p className="text-sm uppercase tracking-[0.2em] text-gray-400 mb-3">
        {smallTitle}
      </p>

      <h2 className="text-3xl md:text-5xl font-bold text-white">{title}</h2>
    </div>
  );
}
