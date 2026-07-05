const steps = ['Pending', 'Verified', 'Assigned', 'Resolved'];

export default function Timeline({ currentStatus }) {
  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div className="flex items-center gap-1 sm:gap-2">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 sm:h-8 sm:w-8 ${
                i <= currentIndex
                  ? 'bg-civic-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500'
              }`}
            >
              {i < currentIndex ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                i + 1
              )}
            </div>
            <span
              className={`mt-1 text-[10px] font-medium sm:text-xs ${
                i === currentIndex
                  ? 'text-civic-600 dark:text-civic-400'
                  : i < currentIndex
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-400 dark:text-gray-500'
              }`}
            >
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`mx-1 mb-5 h-0.5 w-8 sm:mx-2 sm:w-12 ${
                i < currentIndex ? 'bg-civic-600' : 'bg-gray-200 dark:bg-gray-700'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
