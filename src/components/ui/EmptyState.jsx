export default function EmptyState({
  icon: Icon,
  title = 'No content available',
  description = 'There is nothing to display here yet.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon && (
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-civic-50 dark:bg-gray-800">
          <Icon className="h-8 w-8 text-civic-500 dark:text-civic-400" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
