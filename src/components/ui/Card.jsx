export default function Card({
  children,
  className = '',
  hover = true,
  padding = true,
}) {
  return (
    <div
      className={`rounded-2xl border border-gray-100 bg-white transition-all duration-300 dark:border-gray-800 dark:bg-gray-900 ${
        padding ? 'p-6 sm:p-8' : ''
      } ${
        hover
          ? 'hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-gray-900/50 hover:-translate-y-1'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
