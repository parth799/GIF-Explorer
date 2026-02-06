interface EmptyStateProps {
  message?: string;
}

export default function EmptyState({
  message = "No GIFs found. Try a different search term!",
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="64"
        height="64"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="empty-icon"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 15h8" />
        <path d="M9 9h.01" />
        <path d="M15 9h.01" />
      </svg>
      <p className="empty-text">{message}</p>
    </div>
  );
}
