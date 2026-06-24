export default function Container({ children, className = "" }) {
  return (
    <div className={`max-w-7xl mx-auto px-5 md:px-6 ${className}`}>
      {children}
    </div>
  );
}
